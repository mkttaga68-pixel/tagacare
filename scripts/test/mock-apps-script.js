// Máy chủ giả lập Web App Apps Script (chạy nguyên Code.gs, Sheet trong bộ nhớ) để thử form trên trình duyệt.
//   node scripts/test/mock-apps-script.js   ->  http://localhost:8090/exec
//   /__dump xem dữ liệu "Sheet";  /__fail?on=1 giả lập Google lỗi;  /__fail?on=0 tắt.
const http = require("http");
const { createRuntime } = require("./gas-mock.js");
const rt = createRuntime({ props: process.env.MOCK_KEY ? { ADMIN_KEY: process.env.MOCK_KEY } : {} });
if (process.env.MOCK_SEED) { // dữ liệu mẫu rải 10 ngày để thử Dashboard
  const src = ["facebook", "facebook", "tiktok", "google", ""], prod = ["JUMSTART", "Trà thảo mộc", "G-Fiber Complex", "JUMSTART", ""];
  for (let i = 0; i < 24; i++) {
    rt.post({ lead_id: "L-2026-seed" + String(i).padStart(4, "0"), ho_ten: "Khách " + i, so_dien_thoai: "09" + String(10000000 + i * 7919).slice(0, 8), san_pham: prod[i % 5], nguon: src[i % 5] || "Direct", utm_source: src[i % 5], utm_medium: i % 5 < 3 ? "paid_social" : "", utm_campaign: "camp" + (i % 3), device: i % 3 ? "mobile" : "desktop", landing_page: "https://x/" + (i % 2 ? "san-pham.html" : "") });
    const r = rt.sheets["Trang tính1"].rows[i + 1]; r[1] = new Date(Date.now() - (i % 10) * 86400000);
    if (i % 4 === 0) r[20] = "Đã gọi";
  }
  rt.post({ lead_id: "L-2026-testrow1", is_test: true, ho_ten: "T", so_dien_thoai: "0900000000" });
}
const cors = { "Access-Control-Allow-Origin": "*", "Access-Control-Allow-Headers": "*" };
http.createServer((req, res) => {
  const u = new URL(req.url, "http://localhost:8090");
  const send = (code, body, type = "application/json; charset=utf-8") => { res.writeHead(code, { ...cors, "Content-Type": type }); res.end(typeof body === "string" ? body : JSON.stringify(body)); };
  if (req.method === "OPTIONS") return send(204, "");
  if (u.pathname === "/__dump") return send(200, { lead: rt.sheets["Trang tính1"] && rt.sheets["Trang tính1"].rows, log: rt.sheets["Nhật ký đồng bộ"] && rt.sheets["Nhật ký đồng bộ"].rows });
  if (u.pathname === "/__fail") { rt.failWrites.on = u.searchParams.get("on") === "1"; return send(200, { fail: rt.failWrites.on }); }
  if (u.pathname !== "/exec") return send(404, { ok: false });
  if (req.method === "GET") return send(200, rt.get(Object.fromEntries(u.searchParams)));
  let b = ""; req.on("data", (c) => (b += c)); req.on("end", () => send(200, rt.post(b)));
}).listen(8090, "127.0.0.1", () => console.log("Mock Apps Script: http://localhost:8090/exec"));
