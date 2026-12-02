// Kiểm thử Worker (chạy: node scripts/test/worker.test.js) — upstream Meta/TikTok/Google được GIẢ LẬP.
const assert = require("assert");
const crypto = require("crypto");
const path = require("path");
(async () => {
  const worker = (await import(path.join(__dirname, "../../integrations/cloudflare-worker/src/index.js"))).default;
  const { publicKey, privateKey } = crypto.generateKeyPairSync("rsa", { modulusLength: 2048 });
  const sa = JSON.stringify({ client_email: "svc@x.iam.gserviceaccount.com", private_key: privateKey.export({ type: "pkcs8", format: "pem" }) });
  let calls = [], jwtOk = false, metaFail = false;
  globalThis.fetch = async (url, init) => {
    url = String(url); const body = init && init.body; calls.push({ url, init });
    const j = (o, s = 200) => new Response(JSON.stringify(o), { status: s });
    if (url.includes("graph.facebook.com")) return metaFail ? j({ error: { message: "Invalid token" } }, 400) : j({ events_received: 1 });
    if (url.includes("business-api.tiktok.com")) return j({ code: 0, message: "OK" });
    if (url.includes("oauth2.googleapis.com")) {
      const jwt = new URLSearchParams(body).get("assertion"), [h, c, s] = jwt.split(".");
      jwtOk = crypto.verify("RSA-SHA256", Buffer.from(h + "." + c), publicKey, Buffer.from(s, "base64url"));
      return j({ access_token: "tok123", expires_in: 3600 });
    }
    if (url.includes("analyticsdata.googleapis.com")) {
      const b = JSON.parse(body);
      if (b.dimensions && b.dimensions[0].name === "date") return j({ rows: [{ dimensionValues: [{ value: "20261201" }], metricValues: [{ value: "10" }, { value: "7" }, { value: "30" }] }, { dimensionValues: [{ value: "20261202" }], metricValues: [{ value: "5" }, { value: "4" }, { value: "12" }] }] });
      if (b.dimensions && b.dimensions[0].name === "eventName") return j({ rows: [{ dimensionValues: [{ value: "click_zalo" }], metricValues: [{ value: "9" }] }] });
      return j({ rows: [{ metricValues: [{ value: "9" }, { value: "15" }, { value: "42" }] }] });
    }
    return j({}, 404);
  };
  const env = { ALLOWED_ORIGINS: "https://tagacare.com", META_PIXEL_ID: "123456789", META_ACCESS_TOKEN: "META_SECRET", TIKTOK_PIXEL_CODE: "CTEST", TIKTOK_ACCESS_TOKEN: "TT_SECRET", ADMIN_KEY: "adminkey1", GA4_PROPERTY_ID: "999", GA_SERVICE_ACCOUNT: sa };
  const ev = (o = {}) => Object.assign({ event_name: "generate_lead", event_id: "L-20261201-abcd1234", page_url: "https://tagacare.com/lien-he.html", consent_marketing: true, fbp: "fb.1.1.2", ttclid: "TTC" }, o);
  const req = (path, o = {}) => new Request("https://w.example" + path, Object.assign({ headers: { Origin: "https://tagacare.com", "CF-Connecting-IP": "1.2.3.4", "User-Agent": "UA/1" } }, o));
  const post = (b, o = {}) => worker.fetch(req("/api/event", Object.assign({ method: "POST", body: typeof b === "string" ? b : JSON.stringify(b) }, o)), env, {});
  let n = 0; const ok = async (name, fn) => { calls = []; await fn(); n++; console.log("  ✓", name); };

  await ok("gửi Lead: Meta CAPI + TikTok, cùng event_id, KHÔNG có họ tên/SĐT", async () => {
    const r = await (await post(ev())).json();
    assert.deepStrictEqual([r.ok, r.meta.status, r.tiktok.status], [true, "ok", "ok"]);
    const m = JSON.parse(calls.find((c) => c.url.includes("facebook")).init.body), t = JSON.parse(calls.find((c) => c.url.includes("tiktok")).init.body);
    assert.strictEqual(m.data[0].event_id, "L-20261201-abcd1234"); assert.strictEqual(m.data[0].event_name, "Lead"); assert.strictEqual(m.data[0].action_source, "website");
    assert.strictEqual(m.data[0].user_data.client_ip_address, "1.2.3.4"); assert.strictEqual(t.data[0].event, "SubmitForm"); assert.strictEqual(t.data[0].event_id, "L-20261201-abcd1234");
    assert.strictEqual(calls.find((c) => c.url.includes("tiktok")).init.headers["Access-Token"], "TT_SECRET");
    assert.ok(!/ho_ten|so_dien_thoai|phone|em_|ph:/.test(JSON.stringify([m, t])));
  });
  await ok("TikTok page_view bị bỏ qua (tránh trùng vì Pixel trình duyệt không có event_id), Meta vẫn nhận", async () => {
    const r = await (await post(ev({ event_name: "page_view", event_id: "pv-abcdef123456" }))).json();
    assert.deepStrictEqual([r.meta.status, r.tiktok.status], ["ok", "skipped"]);
  });
  await ok("không có đồng ý Marketing -> từ chối, không gọi ai", async () => {
    const res = await post(ev({ consent_marketing: false })); assert.strictEqual(res.status, 400); assert.strictEqual(calls.length, 0);
  });
  await ok("từ chối: sự kiện lạ, event_id xấu, URL xấu, JSON hỏng, quá lớn", async () => {
    assert.strictEqual((await post(ev({ event_name: "hack" }))).status, 400);
    assert.strictEqual((await post(ev({ event_id: "a b" }))).status, 400);
    assert.strictEqual((await post(ev({ page_url: "javascript:1" }))).status, 400);
    assert.strictEqual((await post("{xx")).status, 400);
    assert.strictEqual((await post(ev({ product_id: "x".repeat(5000) }))).status, 413);
    assert.strictEqual(calls.length, 0);
  });
  await ok("Origin lạ bị chặn (403); Origin hợp lệ có CORS", async () => {
    const bad = await post(ev(), { headers: { Origin: "https://evil.com", "CF-Connecting-IP": "9.9.9.9" } });
    assert.strictEqual(bad.status, 403);
    const good = await post(ev()); assert.strictEqual(good.headers.get("Access-Control-Allow-Origin"), "https://tagacare.com");
  });
  await ok("Meta lỗi -> báo error nhưng không làm hỏng TikTok", async () => {
    metaFail = true; const r = await (await post(ev())).json(); metaFail = false;
    assert.deepStrictEqual([r.meta.status, r.tiktok.status], ["error", "ok"]); assert.ok(!JSON.stringify(r).includes("META_SECRET"));
  });
  await ok("chưa cấu hình token -> not_configured (không gọi ra ngoài)", async () => {
    const r = await (await worker.fetch(req("/api/event", { method: "POST", body: JSON.stringify(ev()) }), { ALLOWED_ORIGINS: "https://tagacare.com" }, {})).json();
    assert.deepStrictEqual([r.meta.status, r.tiktok.status], ["not_configured", "not_configured"]); assert.strictEqual(calls.length, 0);
  });
  await ok("GA4: cần ADMIN_KEY; có khóa -> chữ ký JWT đúng, số liệu đúng, Users lấy từ báo cáo tổng", async () => {
    assert.strictEqual((await worker.fetch(req("/api/ga4?from=2026-12-01&to=2026-12-02"), env, {})).status, 403);
    assert.strictEqual((await worker.fetch(req("/api/ga4"), { ...env, ADMIN_KEY: "" }, {})).status, 503);
    const r = await (await worker.fetch(req("/api/ga4?from=2026-12-01&to=2026-12-02", { headers: { Origin: "https://tagacare.com", Authorization: "Bearer adminkey1" } }), env, {})).json();
    assert.ok(jwtOk, "JWT phải ký đúng RS256");
    assert.deepStrictEqual(r.totals, { sessions: 15, users: 9, pageViews: 42 }); assert.strictEqual(r.byDay["2026-12-01"].sessions, 10); assert.strictEqual(r.events.click_zalo, 9);
    assert.ok(calls.filter((c) => c.url.includes("analyticsdata")).every((c) => c.init.headers.Authorization === "Bearer tok123"));
  });
  await ok("health không lộ bí mật; /api/log cần khóa", async () => {
    const h = await (await worker.fetch(req("/api/health"), env, {})).text(); assert.ok(!/META_SECRET|TT_SECRET|adminkey1|PRIVATE/.test(h)); assert.ok(JSON.parse(h).meta);
    assert.strictEqual((await worker.fetch(req("/api/log"), env, {})).status, 403);
  });
  await ok("giới hạn tần suất: >60 sự kiện/phút/IP bị chặn 429", async () => {
    let last; for (let i = 0; i < 65; i++) last = await post(ev(), { headers: { Origin: "https://tagacare.com", "CF-Connecting-IP": "7.7.7.7" } });
    assert.strictEqual(last.status, 429);
  });
  console.log(`\nĐạt ${n} kiểm thử.`);
})().catch((e) => { console.error(e); process.exit(1); });
