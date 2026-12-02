#!/usr/bin/env node
// Chạy toàn bộ môi trường sửa web trên máy: web (cổng 8088) + máy chủ Decap (cổng 8081)
// + tự dựng lại HTML mỗi khi nội dung trong site/content thay đổi.
//   npm run dev   ->   web: http://localhost:8088/   quản trị: http://localhost:8088/admin/
const http = require("http");
const fs = require("fs");
const path = require("path");
const { spawn } = require("child_process");
const { build } = require("./build.js");

const ROOT = path.resolve(__dirname, "..");
const SITE = path.join(ROOT, "site");
const TYPES = { ".html": "text/html; charset=utf-8", ".css": "text/css", ".js": "text/javascript", ".json": "application/json", ".yml": "text/yaml; charset=utf-8", ".md": "text/plain; charset=utf-8", ".jpg": "image/jpeg", ".jpeg": "image/jpeg", ".png": "image/png", ".webp": "image/webp", ".svg": "image/svg+xml", ".ico": "image/x-icon", ".mp4": "video/mp4" };

http.createServer((req, res) => {
  let p = decodeURIComponent(req.url.split("?")[0]);
  if (p.endsWith("/")) p += "index.html";
  const f = path.join(SITE, path.normalize(p));
  if (!f.startsWith(SITE) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { res.writeHead(404); return res.end("Not found"); }
  res.writeHead(200, { "Content-Type": TYPES[path.extname(f).toLowerCase()] || "application/octet-stream", "Cache-Control": "no-store" });
  fs.createReadStream(f).pipe(res);
}).listen(8088, "127.0.0.1", () => console.log("Web:      http://localhost:8088/\nQuản trị: http://localhost:8088/admin/"));

const cms = spawn("npx", ["--yes", "decap-server"], { cwd: ROOT, stdio: "inherit", shell: process.platform === "win32" });
process.on("SIGINT", () => { cms.kill(); process.exit(0); });
process.on("exit", () => cms.kill());

let timer = null;
const run = () => { clearTimeout(timer); timer = setTimeout(() => build().catch((e) => console.error("LỖI DỰNG:", e.message)), 400); };
fs.watch(path.join(SITE, "content"), { recursive: true }, run);
build().catch((e) => console.error("LỖI DỰNG:", e.message));
