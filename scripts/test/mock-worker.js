// Chạy Worker thật (src/index.js) trên máy, upstream Meta/TikTok bị GIẢ LẬP và ghi lại: http://localhost:8787
// /__calls xem các lần "gọi ra Meta/TikTok".  Dùng để thử website <-> Worker trên trình duyệt.
const http = require("http"), path = require("path");
const calls = [];
globalThis.__realFetch = globalThis.fetch;
const crypto = require("crypto");
const { privateKey } = crypto.generateKeyPairSync("rsa", { modulusLength: 2048 });
const j = (o) => new Response(JSON.stringify(o), { status: 200 });
globalThis.fetch = async (url, init) => {
  url = String(url);
  if (url.includes("oauth2.googleapis.com")) return j({ access_token: "t", expires_in: 3600 });
  if (url.includes("analyticsdata")) {
    const b = JSON.parse(init.body);
    if (b.dimensions && b.dimensions[0].name === "date") return j({ rows: [0, 1, 2].map((i) => ({ dimensionValues: [{ value: "2026120" + (1 + i) }], metricValues: [{ value: String(40 + i * 7) }, { value: String(30 + i * 5) }, { value: String(120 + i * 20) }] })) });
    if (b.dimensions) return j({ rows: [["view_item", 88], ["view_blog", 41], ["click_zalo", 17], ["click_messenger", 3], ["click_hotline", 9]].map((x) => ({ dimensionValues: [{ value: x[0] }], metricValues: [{ value: String(x[1]) }] })) });
    return j({ rows: [{ metricValues: [{ value: "95" }, { value: "131" }, { value: "460" }] }] });
  }
  return mockUpstream(url, init);
};
async function mockUpstream(url, init) { calls.push({ url: String(url), body: init && init.body ? JSON.parse(init.body) : null }); return new Response(JSON.stringify({ code: 0, events_received: 1 }), { status: 200 }); }
(async () => {
  const worker = (await import(path.join(__dirname, "../../integrations/cloudflare-worker/src/index.js"))).default;
  const env = { ALLOW_LOCALHOST: "1", ALLOWED_ORIGINS: "", META_PIXEL_ID: "123456789012345", META_ACCESS_TOKEN: "x", TIKTOK_PIXEL_CODE: "CTESTPIXEL0001", TIKTOK_ACCESS_TOKEN: "y", ADMIN_KEY: "demo123", GA4_PROPERTY_ID: "999", GA_SERVICE_ACCOUNT: JSON.stringify({ client_email: "s@x.iam", private_key: privateKey.export({ type: "pkcs8", format: "pem" }) }) };
  http.createServer(async (req, res) => {
    if (req.url === "/__calls") { res.writeHead(200, { "Access-Control-Allow-Origin": "*", "Content-Type": "application/json" }); return res.end(JSON.stringify(calls)); }
    let b = ""; req.on("data", (c) => (b += c)); req.on("end", async () => {
      const r = await worker.fetch(new Request("http://localhost:8787" + req.url, { method: req.method, headers: { ...req.headers, "CF-Connecting-IP": "127.0.0.1" }, body: ["GET", "HEAD"].includes(req.method) ? undefined : b }), env, {});
      res.writeHead(r.status, Object.fromEntries(r.headers)); res.end(await r.text());
    });
  }).listen(8787, "127.0.0.1", () => console.log("Mock Worker: http://localhost:8787"));
})();
