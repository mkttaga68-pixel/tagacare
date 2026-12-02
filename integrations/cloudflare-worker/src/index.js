/**
 * Máy chủ nhỏ (Cloudflare Worker) cho Giai đoạn 4 — DEC-013.
 *  POST /api/event  : nhận sự kiện từ website (đã có đồng ý) -> gửi Meta Conversions API + TikTok Events API
 *  GET  /api/ga4    : (cần ADMIN_KEY) đọc số liệu GA4 cho Dashboard
 *  GET  /api/log    : (cần ADMIN_KEY) nhật ký gửi gần nhất (cần KV "LOG")
 *  GET  /api/health : trạng thái cấu hình (không lộ bí mật)
 * Bí mật (secret) chỉ nằm ở Cloudflare, KHÔNG nằm trong website/GitHub. Lead vẫn đi qua Apps Script -> Google Sheet.
 */
const META_EVENTS = { page_view: "PageView", view_item: "ViewContent", search: "Search", generate_lead: "Lead", click_zalo: "Contact", click_messenger: "Contact", click_hotline: "Contact" };
const TIKTOK_EVENTS = { view_item: "ViewContent", search: "Search", generate_lead: "SubmitForm", click_zalo: "Contact", click_messenger: "Contact", click_hotline: "Contact" };
const GA_EVENTS = ["view_item_list", "view_item", "view_blog", "view_quality_document", "search", "click_zalo", "click_messenger", "click_hotline", "form_start", "form_submit", "generate_lead"];
const MAX_BODY = 4000;
const buckets = new Map(); // giới hạn tần suất theo IP (trong 1 isolate)

export default {
  async fetch(req, env, ctx) {
    const url = new URL(req.url);
    const origin = req.headers.get("Origin") || "";
    const cors = corsHeaders(origin, env);
    if (req.method === "OPTIONS") return new Response(null, { status: 204, headers: cors });
    const send = (obj, status = 200) => new Response(JSON.stringify(obj), { status, headers: { ...cors, "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" } });
    try {
      if (url.pathname === "/api/health") return send(health(env));
      if (url.pathname === "/api/event" && req.method === "POST") {
        if (origin && !cors["Access-Control-Allow-Origin"]) return send({ ok: false, error: "origin" }, 403);
        if (rateLimited(req.headers.get("CF-Connecting-IP") || "x")) return send({ ok: false, error: "rate" }, 429);
        return send(await handleEvent(req, env, ctx));
      }
      if (url.pathname === "/api/ga4" || url.pathname === "/api/log") {
        if (!authorized(req, env)) return send({ ok: false, error: env.ADMIN_KEY ? "forbidden" : "no_key" }, env.ADMIN_KEY ? 403 : 503);
        return send(url.pathname === "/api/ga4" ? await ga4Report(url, env) : await readLog(env));
      }
      return send({ ok: false, error: "not_found" }, 404);
    } catch (e) {
      return send({ ok: false, error: e.status ? e.message : "server" }, e.status || 500);
    }
  },
};

function corsHeaders(origin, env) {
  const allow = String(env.ALLOWED_ORIGINS || "").split(",").map((s) => s.trim()).filter(Boolean);
  const local = env.ALLOW_LOCALHOST === "1" && /^http:\/\/localhost:\d+$/.test(origin);
  const h = { Vary: "Origin", "Access-Control-Allow-Headers": "Content-Type, Authorization", "Access-Control-Allow-Methods": "GET, POST, OPTIONS" };
  if (origin && (allow.includes(origin) || local)) h["Access-Control-Allow-Origin"] = origin;
  return h;
}
function health(env) {
  return { ok: true, meta: !!(env.META_PIXEL_ID && env.META_ACCESS_TOKEN), tiktok: !!(env.TIKTOK_PIXEL_CODE && env.TIKTOK_ACCESS_TOKEN), ga4: !!(env.GA4_PROPERTY_ID && env.GA_SERVICE_ACCOUNT), log: !!env.LOG, admin_key: !!env.ADMIN_KEY, test_mode: !!(env.META_TEST_EVENT_CODE || env.TIKTOK_TEST_EVENT_CODE) };
}
function rateLimited(ip) {
  const now = Date.now(), b = buckets.get(ip) || { t: now, n: 0 };
  if (now - b.t > 60000) { b.t = now; b.n = 0; }
  b.n++; buckets.set(ip, b);
  if (buckets.size > 5000) buckets.clear();
  return b.n > 60;
}
function authorized(req, env) {
  const key = env.ADMIN_KEY; if (!key) return false;
  const got = (req.headers.get("Authorization") || "").replace(/^Bearer\s+/i, "");
  if (got.length !== key.length) return false;
  let d = 0; for (let i = 0; i < key.length; i++) d |= got.charCodeAt(i) ^ key.charCodeAt(i);
  return d === 0;
}
const str = (v, n) => (typeof v === "string" ? v.slice(0, n) : "");

async function handleEvent(req, env, ctx) {
  const raw = await req.text();
  if (raw.length > MAX_BODY) throw httpErr(413, "too_large");
  let b; try { b = JSON.parse(raw); } catch (e) { throw httpErr(400, "bad_json"); }
  // Chỉ nhận khi website báo khách đã đồng ý nhóm Marketing
  if (b.consent_marketing !== true) throw httpErr(400, "no_consent");
  const name = str(b.event_name, 40), id = str(b.event_id, 64);
  if (!/^[A-Za-z0-9_-]{6,64}$/.test(id)) throw httpErr(400, "bad_event_id");
  if (!META_EVENTS[name] && !TIKTOK_EVENTS[name]) throw httpErr(400, "event_not_supported");
  const pageUrl = str(b.page_url, 500);
  if (!/^https?:\/\//.test(pageUrl)) throw httpErr(400, "bad_url");
  const ip = req.headers.get("CF-Connecting-IP") || "";
  const ua = req.headers.get("User-Agent") || "";
  const now = Math.floor(Date.now() / 1000);
  const t = Number(b.event_time) > 0 && Math.abs(now - Number(b.event_time)) < 7 * 86400 ? Math.floor(Number(b.event_time)) : now;
  const e = { name, id, t, pageUrl, ip, ua, fbp: str(b.fbp, 120), fbc: str(b.fbc, 160), ttp: str(b.ttp, 120), ttclid: str(b.ttclid, 160), product: str(b.product_id, 80), term: str(b.search_term, 60), ref: str(b.referrer, 300) };
  const [meta, tiktok] = await Promise.all([sendMeta(e, env), sendTikTok(e, env)]);
  const result = { ok: true, event_id: id, meta, tiktok };
  const entry = { t: new Date().toISOString(), event: name, event_id: id, meta: meta.status, tiktok: tiktok.status };
  if (env.LOG) ctx && ctx.waitUntil ? ctx.waitUntil(logEntry(env, entry)) : await logEntry(env, entry);
  return result;
}
function httpErr(status, message) { const e = new Error(message); e.status = status; return e; }

async function sendMeta(e, env) {
  if (!META_EVENTS[e.name]) return { status: "skipped" };
  if (!env.META_PIXEL_ID || !env.META_ACCESS_TOKEN) return { status: "not_configured" };
  const user = { client_ip_address: e.ip, client_user_agent: e.ua };
  if (e.fbp) user.fbp = e.fbp; if (e.fbc) user.fbc = e.fbc;
  const custom = {}; if (e.product) { custom.content_ids = [e.product]; custom.content_type = "product"; } if (e.term) custom.search_string = e.term;
  const body = { data: [{ event_name: META_EVENTS[e.name], event_time: e.t, event_id: e.id, event_source_url: e.pageUrl, action_source: "website", user_data: user, custom_data: custom }], access_token: env.META_ACCESS_TOKEN };
  if (env.META_TEST_EVENT_CODE) body.test_event_code = env.META_TEST_EVENT_CODE;
  return post(`https://graph.facebook.com/v21.0/${encodeURIComponent(env.META_PIXEL_ID)}/events`, body, {});
}
async function sendTikTok(e, env) {
  if (!TIKTOK_EVENTS[e.name]) return { status: "skipped" };
  if (!env.TIKTOK_PIXEL_CODE || !env.TIKTOK_ACCESS_TOKEN) return { status: "not_configured" };
  const user = { ip: e.ip, user_agent: e.ua }; if (e.ttp) user.ttp = e.ttp; if (e.ttclid) user.ttclid = e.ttclid;
  const props = {}; if (e.product) props.content_id = e.product; if (e.term) props.query = e.term;
  const body = { event_source: "web", event_source_id: env.TIKTOK_PIXEL_CODE, data: [{ event: TIKTOK_EVENTS[e.name], event_time: e.t, event_id: e.id, user, page: { url: e.pageUrl, referrer: e.ref }, properties: props }] };
  if (env.TIKTOK_TEST_EVENT_CODE) body.test_event_code = env.TIKTOK_TEST_EVENT_CODE;
  const r = await post("https://business-api.tiktok.com/open_api/v1.3/event/track/", body, { "Access-Token": env.TIKTOK_ACCESS_TOKEN });
  return r;
}
async function post(url, body, headers) {
  try {
    const r = await fetch(url, { method: "POST", headers: { "Content-Type": "application/json", ...headers }, body: JSON.stringify(body) });
    let j = null; try { j = await r.json(); } catch (x) {}
    const ok = r.ok && !(j && j.code && j.code !== 0); // TikTok trả code != 0 khi lỗi
    return ok ? { status: "ok" } : { status: "error", http: r.status, detail: String((j && (j.message || (j.error && j.error.message))) || "").slice(0, 160) };
  } catch (e) { return { status: "error", detail: "network" }; }
}
async function logEntry(env, entry) {
  try { await env.LOG.put(`evt:${String(9e15 - Date.now())}:${entry.event_id}`, JSON.stringify(entry), { expirationTtl: 14 * 86400 }); } catch (e) {}
}
async function readLog(env) {
  if (!env.LOG) return { ok: true, log: [], note: "Chưa gắn KV LOG" };
  const l = await env.LOG.list({ prefix: "evt:", limit: 100 });
  const items = await Promise.all(l.keys.map(async (k) => { try { return JSON.parse(await env.LOG.get(k.name)); } catch (e) { return null; } }));
  const log = items.filter(Boolean);
  const count = (f) => log.filter(f).length;
  return { ok: true, log, summary: { total: log.length, meta_ok: count((x) => x.meta === "ok"), meta_error: count((x) => x.meta === "error"), tiktok_ok: count((x) => x.tiktok === "ok"), tiktok_error: count((x) => x.tiktok === "error") } };
}

// ---------- GA4 Data API (tài khoản dịch vụ) ----------
let tokenCache = { v: null, exp: 0 };
async function googleToken(env) {
  if (tokenCache.v && Date.now() < tokenCache.exp - 60000) return tokenCache.v;
  let sa; try { sa = JSON.parse(env.GA_SERVICE_ACCOUNT); } catch (e) { throw httpErr(500, "bad_service_account"); }
  const now = Math.floor(Date.now() / 1000);
  const claim = { iss: sa.client_email, scope: "https://www.googleapis.com/auth/analytics.readonly", aud: "https://oauth2.googleapis.com/token", iat: now, exp: now + 3600 };
  const enc = (o) => b64url(new TextEncoder().encode(JSON.stringify(o)));
  const unsigned = enc({ alg: "RS256", typ: "JWT" }) + "." + enc(claim);
  const pem = String(sa.private_key).replace(/-----[^-]+-----/g, "").replace(/\s+/g, "");
  const key = await crypto.subtle.importKey("pkcs8", Uint8Array.from(atob(pem), (c) => c.charCodeAt(0)), { name: "RSASSA-PKCS1-v1_5", hash: "SHA-256" }, false, ["sign"]);
  const sig = await crypto.subtle.sign("RSASSA-PKCS1-v1_5", key, new TextEncoder().encode(unsigned));
  const r = await fetch("https://oauth2.googleapis.com/token", { method: "POST", headers: { "Content-Type": "application/x-www-form-urlencoded" }, body: "grant_type=" + encodeURIComponent("urn:ietf:params:oauth:grant-type:jwt-bearer") + "&assertion=" + unsigned + "." + b64url(new Uint8Array(sig)) });
  const j = await r.json().catch(() => ({}));
  if (!r.ok || !j.access_token) throw httpErr(502, "google_auth");
  tokenCache = { v: j.access_token, exp: Date.now() + (j.expires_in || 3600) * 1000 };
  return tokenCache.v;
}
function b64url(buf) { let s = ""; buf.forEach((b) => (s += String.fromCharCode(b))); return btoa(s).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, ""); }

async function ga4Report(url, env) {
  if (!env.GA4_PROPERTY_ID || !env.GA_SERVICE_ACCOUNT) throw httpErr(503, "ga4_not_configured");
  const re = /^\d{4}-\d{2}-\d{2}$/;
  const from = re.test(url.searchParams.get("from") || "") ? url.searchParams.get("from") : "7daysAgo";
  const to = re.test(url.searchParams.get("to") || "") ? url.searchParams.get("to") : "today";
  const token = await googleToken(env);
  const call = async (body) => {
    const r = await fetch(`https://analyticsdata.googleapis.com/v1beta/properties/${encodeURIComponent(env.GA4_PROPERTY_ID)}:runReport`, { method: "POST", headers: { Authorization: "Bearer " + token, "Content-Type": "application/json" }, body: JSON.stringify(body) });
    if (!r.ok) throw httpErr(502, "ga4_api_" + r.status);
    return r.json();
  };
  const dr = [{ startDate: from, endDate: to }];
  const [days, events] = await Promise.all([
    call({ dateRanges: dr, dimensions: [{ name: "date" }], metrics: [{ name: "sessions" }, { name: "totalUsers" }, { name: "screenPageViews" }], orderBys: [{ dimension: { dimensionName: "date" } }], limit: 400 }),
    call({ dateRanges: dr, dimensions: [{ name: "eventName" }], metrics: [{ name: "eventCount" }], dimensionFilter: { filter: { fieldName: "eventName", inListFilter: { values: GA_EVENTS } } }, limit: 50 }),
  ]);
  const byDay = {}, totals = { sessions: 0, users: 0, pageViews: 0 };
  (days.rows || []).forEach((r) => {
    const d = r.dimensionValues[0].value, k = d.slice(0, 4) + "-" + d.slice(4, 6) + "-" + d.slice(6, 8);
    const s = +r.metricValues[0].value, u = +r.metricValues[1].value, p = +r.metricValues[2].value;
    byDay[k] = { sessions: s, users: u, pageViews: p }; totals.sessions += s; totals.pageViews += p;
  });
  // Users toàn kỳ KHÔNG bằng tổng users từng ngày (một người quay lại nhiều ngày) -> lấy từ báo cáo tổng riêng
  const tot = await call({ dateRanges: dr, metrics: [{ name: "totalUsers" }, { name: "sessions" }, { name: "screenPageViews" }] });
  if (tot.rows && tot.rows[0]) { totals.users = +tot.rows[0].metricValues[0].value; totals.sessions = +tot.rows[0].metricValues[1].value; totals.pageViews = +tot.rows[0].metricValues[2].value; }
  const ev = {}; (events.rows || []).forEach((r) => (ev[r.dimensionValues[0].value] = +r.metricValues[0].value));
  return { ok: true, source: "GA4", from, to, totals, byDay, events: ev, generatedAt: new Date().toISOString() };
}
