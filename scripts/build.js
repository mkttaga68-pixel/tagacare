#!/usr/bin/env node
// Dựng nội dung do Decap CMS quản lý vào HTML tĩnh (DEC-010).
//   Nguồn:  site/content/blog/*.md  và  site/content/san-pham/*.json
//   Ghi vào: site/blog/*.html, site/san-pham/*.html, các danh sách ở trang chủ / Blog / Sản phẩm, mục tìm kiếm.
// Chỉ thay đúng các vùng đã định (dấu <!--CMS:...--> hoặc thẻ cố định); phần còn lại của trang giữ nguyên.
// Chạy:  npm run build
const fs = require("fs");
const path = require("path");
let marked; // marked chỉ có bản ESM -> nạp bằng import() động
const YAML = require("yaml");

const ROOT = path.resolve(__dirname, "..");
const SITE = path.join(ROOT, "site");
const BRAND = "Nguyễn Trà Giang";
const SITE_URL = "https://tagacare.com";

const esc = (s) => String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const read = (p) => fs.readFileSync(p, "utf8");
const write = (p, s) => { if (!fs.existsSync(p) || read(p) !== s) fs.writeFileSync(p, s, "utf8"); };
const abs = (p, up) => (p || "").replace(/^\/assets\//, up + "assets/");
const formatDate = (iso) => {
  const m = /^(\d{4})-(\d{2})-(\d{2})/.exec(iso || "");
  return m ? `${m[3]}/${m[2]}/${m[1]}` : "";
};

function replaceOnce(s, re, fn, label) {
  if (!re.test(s)) throw new Error("Không tìm thấy vùng cần thay: " + label);
  return s.replace(re, fn);
}
function replaceRegion(s, name, inner, label) {
  const a = `<!--CMS:${name}-->`, b = `<!--/CMS:${name}-->`;
  const i = s.indexOf(a), j = s.indexOf(b);
  if (i < 0 || j < 0 || j < i) throw new Error("Thiếu dấu vùng " + name + " ở " + label);
  return s.slice(0, i + a.length) + "\n" + inner + "\n" + s.slice(j);
}

// ---------- Đọc dữ liệu ----------
function loadPosts() {
  const dir = path.join(SITE, "content", "blog");
  if (!fs.existsSync(dir)) return [];
  return fs.readdirSync(dir).filter((f) => f.endsWith(".md")).map((f) => {
    const raw = read(path.join(dir, f)).replace(/^﻿/, "");
    const m = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/);
    if (!m) throw new Error("Thiếu frontmatter: " + f);
    const d = YAML.parse(m[1]) || {};
    d.slug = f.replace(/\.md$/, "");
    d.body = m[2];
    d.thu_tu = d.thu_tu === undefined || d.thu_tu === "" ? 99 : Number(d.thu_tu);
    d.thu_tu_trang_chu = d.thu_tu_trang_chu === undefined || d.thu_tu_trang_chu === "" ? 99 : Number(d.thu_tu_trang_chu);
    d.hien_o_blog = d.hien_o_blog !== false;
    d.tieu_de_the = d.tieu_de_the || d.tieu_de;
    d.tieu_de_tab = d.tieu_de_tab || d.tieu_de_the;
    d.tieu_de_trang_chu = d.tieu_de_trang_chu || d.tieu_de_the;
    d.tom_tat_trang_chu = d.tom_tat_trang_chu || d.tom_tat;
    d.tieu_de_ngan = d.tieu_de_ngan || d.tieu_de_the;
    d.anh_mo_ta = d.anh_mo_ta || "";
    return d;
  }).sort((a, b) => a.thu_tu - b.thu_tu);
}
function loadProducts() {
  const dir = path.join(SITE, "content", "san-pham");
  if (!fs.existsSync(dir)) return [];
  return fs.readdirSync(dir).filter((f) => f.endsWith(".json")).map((f) => {
    const d = JSON.parse(read(path.join(dir, f)));
    d.slug = f.replace(/\.json$/, "");
    d.thu_tu = Number(d.thu_tu) || 99;
    d.anh_phu = d.anh_phu || [];
    d.tieu_de_the = d.tieu_de_the || d.ten;
    d.tieu_de_tab = d.tieu_de_tab || d.ten;
    d.ten_ngan = d.ten_ngan || d.ten;
    return d;
  }).sort((a, b) => a.thu_tu - b.thu_tu);
}

// ---------- Bài blog ----------
function relatedHtml(post, posts) {
  const pool = posts.filter((p) => p.hien_o_blog && p.slug !== post.slug);
  const same = pool.filter((p) => p.nhom === post.nhom);
  const rest = pool.filter((p) => p.nhom !== post.nhom);
  return same.concat(rest).slice(0, 6).map((p) =>
    `          <a class="related-item" href="${p.slug}.html"><img loading="lazy" decoding="async" class="post-thumb" src="${esc(abs(p.anh, "../"))}" alt="" /><span class="tag">${esc(p.danh_muc)}</span><h3>${esc(p.tieu_de_the)}</h3></a>`
  ).join("\n");
}

function buildPost(post, posts, templatePath) {
  const file = path.join(SITE, "blog", post.slug + ".html");
  let s = fs.existsSync(file) ? read(file) : read(templatePath);
  const L = post.slug + ".html";
  s = replaceOnce(s, /<title>[\s\S]*?<\/title>/, `<title>${esc(post.tieu_de_tab)} | ${BRAND}</title>`, L + " title");
  s = replaceOnce(s, /(<meta name="description" content=")[^"]*(")/, (_, a, b) => a + esc(post.mo_ta_seo) + b, L + " description");
  s = replaceOnce(s, /(<meta property="og:title" content=")[^"]*(")/, (_, a, b) => a + esc(post.tieu_de_tab) + b, L + " og:title");
  s = replaceOnce(s, /(<meta property="og:description" content=")[^"]*(")/, (_, a, b) => a + esc(post.mo_ta_seo) + b, L + " og:description");
  s = replaceOnce(s, /(<meta property="og:image" content=")[^"]*(")/, (_, a, b) => a + esc(SITE_URL + post.anh) + b, L + " og:image");
  s = replaceOnce(s, /(<meta property="og:url" content=")[^"]*(")/, (_, a, b) => a + esc(SITE_URL + "/blog/" + post.slug + ".html") + b, L + " og:url");
  s = replaceOnce(s, /(<span class="sep">›<\/span><span>)[^<]*(<\/span><\/nav>)/, (_, a, b) => a + esc(post.tieu_de_ngan) + b, L + " breadcrumb");
  s = replaceOnce(s, /(<div class="article-meta"><span class="cat">)[^<]*(<\/span>)/, (_, a, b) => a + esc(post.danh_muc) + b, L + " category");
  s = replaceOnce(s, /(<span class="date">)[^<]*(<\/span>)/, (_, a, b) => a + esc(formatDate(post.ngay_dang)) + b, L + " date");
  s = replaceOnce(s, /(<div class="article-main">[\s\S]*?<h1>)[\s\S]*?(<\/h1>)/, (_, a, b) => a + esc(post.tieu_de) + b, L + " h1");
  const body = marked.parse(post.body || "", { gfm: true }).replace(/(src|href)="\/assets\//g, '$1="../assets/');
  s = replaceRegion(s, "BODY", body.trim(), L);
  s = replaceOnce(s, /(<div class="related-grid">)[\s\S]*?(\s*<\/div>\s*<\/section>)/, (_, a, b) => a + "\n" + relatedHtml(post, posts) + b, L + " related");
  write(file, s);
}

function blogCard(p, home) {
  const href = (home ? "blog/" : "") + p.slug + ".html";
  const up = home ? "" : "../";
  const style = p.anh_vi_tri ? ` style="object-position:${esc(p.anh_vi_tri)}"` : "";
  const open = home ? `        <div class="card post-card">` : `        <div class="card post-card" data-cat="${esc(p.nhom)}">`;
  const more = home ? "" : `<a class="read-more" href="${href}">Đọc bài viết →</a>`;
  return `${open}
          <a href="${href}"><img class="post-thumb" src="${esc(abs(p.anh, up))}" alt="${esc(p.anh_mo_ta || p.tieu_de_the)}"${style} /></a>
          <div class="post-body"><span class="tag">${esc(p.danh_muc)}</span><h3><a href="${href}">${esc(home ? p.tieu_de_trang_chu : p.tieu_de_the)}</a></h3><p>${esc(home ? p.tom_tat_trang_chu : p.tom_tat)}</p>${more}</div>
        </div>`;
}

// ---------- Sản phẩm ----------
function productCard(p, home, first) {
  const href = "san-pham/" + p.slug + ".html";
  const lazy = first ? "" : ' loading="lazy" decoding="async"';
  return `        <div class="pcard">
          <a class="pimg" href="${href}"><img${lazy} src="${esc(abs(p.anh_chinh, ""))}" alt="${esc(p.anh_mo_ta || p.ten)}" /></a>
          <div class="pbody">
            <div class="pcat">${esc(p.nhom)}</div>
            <h3><a href="${href}">${esc(p.tieu_de_the)}</a></h3>
            <div class="pprice">${esc(p.gia)}</div>
            <a class="pbtn" href="${href}">Xem chi tiết &amp; nhận tư vấn</a>
          </div>
        </div>`;
}

function buildProduct(p) {
  const file = path.join(SITE, "san-pham", p.slug + ".html");
  let s = read(file);
  const L = p.slug + ".html";
  const up = "../";
  s = replaceOnce(s, /<title>[\s\S]*?<\/title>/, `<title>${esc(p.tieu_de_tab)} | ${BRAND}</title>`, L + " title");
  s = replaceOnce(s, /(<meta name="description" content=")[^"]*(")/, (_, a, b) => a + esc(p.mo_ta_seo) + b, L + " description");
  s = replaceOnce(s, /(<span class="sep">›<\/span><span>)[^<]*(<\/span><span class="sep">›<\/span><span>)[^<]*(<\/span><\/nav>)/,
    (_, a, b, c) => a + esc(p.nhom) + b + esc(p.ten_ngan) + c, L + " breadcrumb");
  const imgs = [p.anh_chinh].concat(p.anh_phu).filter(Boolean);
  s = replaceOnce(s, /<div class="pd-main">[\s\S]*?<\/div>/, `<div class="pd-main"><img src="${esc(abs(p.anh_chinh, up))}" alt="${esc(p.anh_mo_ta || p.ten)}" /></div>`, L + " main image");
  const thumbs = imgs.map((u, i) => `<button type="button" class="${i === 0 ? "on" : ""}" data-src="${esc(abs(u, up))}" aria-label="Ảnh ${i + 1}"><img src="${esc(abs(u, up))}" alt="" /></button>`).join("");
  s = replaceOnce(s, /<div class="pd-thumbs">[\s\S]*?<\/div>/, `<div class="pd-thumbs">${thumbs}</div>`, L + " thumbs");
  s = replaceOnce(s, /(<div class="pd-info">\s*<span class="tag">)[^<]*(<\/span>\s*<h1>)[\s\S]*?(<\/h1>\s*<p class="pd-sum">)[\s\S]*?(<\/p>)/,
    (_, a, b, c, d) => a + esc(p.nhom) + b + esc(p.ten) + c + esc(p.tom_tat) + d, L + " info");
  const small = p.gia_ghi_chu ? ` <small>${esc(p.gia_ghi_chu)}</small>` : "";
  s = replaceOnce(s, /<p class="pd-price">[\s\S]*?<\/p>/, `<p class="pd-price">${esc(p.gia)}${small}</p>`, L + " price");
  write(file, s);
}

// ---------- Chạy ----------
async function build() {
  ({ marked } = await import("marked"));
  const posts = loadPosts();
  const products = loadProducts();
  const log = [];

  // Trang bài: mẫu = bài đầu tiên đã có file
  const existing = posts.find((p) => fs.existsSync(path.join(SITE, "blog", p.slug + ".html")));
  if (!existing && posts.length) throw new Error("Không có trang bài mẫu.");
  const templatePath = existing ? path.join(SITE, "blog", existing.slug + ".html") : null;
  for (const p of posts) {
    const isNew = !fs.existsSync(path.join(SITE, "blog", p.slug + ".html"));
    buildPost(p, posts, templatePath);
    if (isNew) log.push("Tạo trang bài mới: blog/" + p.slug + ".html");
  }
  // Bài đã xóa trong CMS -> xóa trang HTML do CMS dựng (có dấu vùng) để không còn bài mồ côi
  const slugs = new Set(posts.map((p) => p.slug));
  for (const f of fs.readdirSync(path.join(SITE, "blog")).filter((f) => f.endsWith(".html") && f !== "index.html")) {
    const slug = f.replace(/\.html$/, "");
    if (!slugs.has(slug) && read(path.join(SITE, "blog", f)).includes("<!--CMS:BODY-->")) {
      fs.unlinkSync(path.join(SITE, "blog", f));
      log.push("Đã xóa trang bài không còn trong CMS: blog/" + f);
    }
  }
  for (const p of products) buildProduct(p);

  // Danh sách
  const list = posts.filter((p) => p.hien_o_blog);
  const rw = (rel, name, html) => { const f = path.join(SITE, rel); write(f, replaceRegion(read(f), name, html, rel)); };
  rw("blog/index.html", "BLOG-LIST", list.map((p) => blogCard(p, false)).join("\n"));
  rw("index.html", "HOME-BLOG", posts.filter((p) => p.hien_o_trang_chu).sort((a, b) => a.thu_tu_trang_chu - b.thu_tu_trang_chu).map((p) => blogCard(p, true)).join("\n"));
  rw("san-pham.html", "PRODUCT-LIST", products.map((p, i) => productCard(p, false, i === 0)).join("\n"));
  rw("index.html", "HOME-PRODUCTS", products.map((p, i) => productCard(p, true, i === 0)).join("\n"));

  // Tìm kiếm
  const entries = products.map((p) => ["san-pham/" + p.slug + ".html", p.tieu_de_the, p.tu_khoa || ""])
    .concat(list.map((p) => ["blog/" + p.slug + ".html", p.tieu_de_the, p.tu_khoa || ""]));
  const js = path.join(SITE, "assets/js/main.js");
  let t = read(js);
  const a = t.indexOf("// CMS:SEARCH-BEGIN"), b = t.indexOf("// CMS:SEARCH-END");
  if (a < 0 || b < 0) throw new Error("Thiếu dấu tìm kiếm trong main.js");
  const body = entries.map((e) => "    " + JSON.stringify(e) + ",").join("\n");
  t = t.slice(0, a) + "// CMS:SEARCH-BEGIN\n" + body + "\n    " + t.slice(b);
  // Cấu hình tích hợp (địa chỉ Apps Script nhận Lead) -> khối CONFIG trong main.js
  const cfgFile = path.join(SITE, "content", "cai-dat", "tich-hop.json");
  const cfg = fs.existsSync(cfgFile) ? JSON.parse(read(cfgFile)) : {};
  const ep = String(cfg.lead_endpoint || "").trim();
  if (ep && !/^https:\/\/script\.google\.com\/macros\/s\/[A-Za-z0-9_-]+\/exec$/.test(ep) && !/^http:\/\/localhost:\d+\//.test(ep)) {
    throw new Error("Địa chỉ nhận Lead không hợp lệ (phải dạng https://script.google.com/macros/s/.../exec): " + ep);
  }
  t = t.replace(/(\/\/ CMS:CONFIG-BEGIN\n)[\s\S]*?(\/\/ CMS:CONFIG-END)/, (_, a, b) => a + "var NTG_LEAD_ENDPOINT = " + JSON.stringify(ep) + ";\n" + b);
  // Tracking & Marketing -> khối TRACK trong main.js (chỉ ID công khai, KHÔNG có bí mật)
  const trFile = path.join(SITE, "content", "cai-dat", "tracking.json");
  const tr = fs.existsSync(trFile) ? JSON.parse(read(trFile)) : {};
  const RULES = { ga4_id: [/^G-[A-Z0-9]{4,}$/, "GA4 (dạng G-XXXXXXXXXX)"], gtm_id: [/^GTM-[A-Z0-9]{4,}$/, "GTM (dạng GTM-XXXXXXX)"], meta_pixel_id: [/^\d{8,20}$/, "Meta Pixel (chỉ gồm số)"], tiktok_pixel_id: [/^[A-Z0-9]{8,30}$/, "TikTok Pixel (chữ hoa + số)"], clarity_id: [/^[a-z0-9]{6,15}$/, "Clarity Project ID"] };
  const track = {};
  for (const k of Object.keys(RULES)) {
    const on = tr[k.replace(/_id$/, "") + "_bat"] !== false;
    const v = String(tr[k] || "").trim();
    if (!v || !on) continue;
    if (!RULES[k][0].test(v)) throw new Error("Mã " + RULES[k][1] + " không hợp lệ: " + v);
    track[k] = v;
  }
  const wu = String(tr.worker_url || "").trim();
  if (wu && tr.capi_bat !== false) {
    if (!/^https:\/\/[A-Za-z0-9.-]+(\/)?$/.test(wu) && !/^http:\/\/localhost:\d+\/?$/.test(wu)) throw new Error("Địa chỉ Worker không hợp lệ (dạng https://ten.workers.dev): " + wu);
    track.worker_url = wu.replace(/\/$/, "");
  }
  t = t.replace(/(\/\/ CMS:TRACK-BEGIN\n)[\s\S]*?(\/\/ CMS:TRACK-END)/, (_, a, b) => a + "var NTG_TRACK = " + JSON.stringify(track) + ";\n" + b);
  write(js, t);
  // Xác minh Google Search Console: thẻ meta trong <head> của mọi trang (cần có trong HTML tĩnh, không thể chèn bằng JS)
  const gsc = String(tr.search_console_token || "").trim();
  if (gsc && !/^[A-Za-z0-9_-]{20,80}$/.test(gsc)) throw new Error("Mã xác minh Search Console không hợp lệ: " + gsc);
  const walk = (d) => fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => e.isDirectory() ? (["admin", "content", "assets"].includes(e.name) ? [] : walk(path.join(d, e.name))) : e.name.endsWith(".html") ? [path.join(d, e.name)] : []);
  for (const f of walk(SITE)) {
    let h = read(f);
    const has = h.includes("<!--CMS:VERIFY-->");
    if (!gsc && !has) continue;
    if (!has) h = h.replace(/(<meta charset[^>]*>\s*)/i, "$1<!--CMS:VERIFY--><!--/CMS:VERIFY-->\n");
    h = h.replace(/<!--CMS:VERIFY-->[\s\S]*?<!--\/CMS:VERIFY-->/, "<!--CMS:VERIFY-->" + (gsc ? `<meta name="google-site-verification" content="${esc(gsc)}" />` : "") + "<!--/CMS:VERIFY-->");
    write(f, h);
  }

  // Sitemap: liệt kê mọi trang HTML công khai (bỏ admin/content/assets/functions) để Google tìm thấy nhanh hơn
  const pages = walk(SITE).map((f) => "/" + path.relative(SITE, f).split(path.sep).join("/")).sort();
  const today = new Date().toISOString().slice(0, 10);
  const urlset = pages.map((u) => `  <url><loc>${SITE_URL}${esc(u)}</loc><lastmod>${today}</lastmod></url>`).join("\n");
  write(path.join(SITE, "sitemap.xml"), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urlset}\n</urlset>\n`);

  console.log(`Đã dựng: ${posts.length} bài blog, ${products.length} sản phẩm, sitemap ${pages.length} trang.`);
  log.forEach((l) => console.log(" - " + l));
}

if (require.main === module) {
  build().catch((e) => { console.error("LỖI DỰNG:", e.message); process.exit(1); });
}
module.exports = { build };
