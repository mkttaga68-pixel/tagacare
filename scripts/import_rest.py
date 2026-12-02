#!/usr/bin/env python3
"""Nhập MỘT LẦN: (1) tách 4 trang sản phẩm thành JSON trong site/content/san-pham/;
(2) chèn dấu vùng <!--CMS:...--> vào các danh sách (blog, trang chủ, sản phẩm) và mục tìm kiếm.
Chạy lại an toàn (bỏ qua nơi đã có dấu)."""
import json, re, html
from pathlib import Path
from bs4 import BeautifulSoup

ROOT = Path(__file__).resolve().parent.parent
SITE = ROOT / "site"
OUT = SITE / "content" / "san-pham"
OUT.mkdir(parents=True, exist_ok=True)


def txt(el):
    return re.sub(r"\s+", " ", el.get_text(" ", strip=True)) if el else ""


def absp(p):
    return re.sub(r"^(\.\./)+", "/", p)


def div_end(s, start):
    """start = vị trí ngay sau thẻ <div ...> mở; trả về vị trí đầu thẻ </div> đóng tương ứng."""
    depth = 1
    for m in re.finditer(r"<(/?)div\b", s[start:]):
        depth += -1 if m.group(1) else 1
        if depth == 0:
            return start + m.start()
    raise ValueError("không cân thẻ div")


def mark_div(path, open_re, name, nth=1):
    f = SITE / path
    s = f.read_text(encoding="utf-8")
    if f"<!--CMS:{name}-->" in s:
        print("đã có dấu:", path, name)
        return
    ms = list(re.finditer(open_re, s))
    m = ms[nth - 1]
    a = m.end()
    b = div_end(s, a)
    # lùi b về đầu dòng chứa thẻ đóng (giữ thụt lề)
    b2 = s.rfind("\n", 0, b) + 1
    s = s[:a] + f"\n<!--CMS:{name}-->" + s[a:b2] + f"<!--/CMS:{name}-->\n" + s[b2:]
    f.write_text(s, encoding="utf-8")
    print("đã chèn dấu:", path, name)


# ---- 1. Sản phẩm ----
js = (SITE / "assets/js/main.js").read_text(encoding="utf-8")
kw = {m.group(1): m.group(3) for m in re.finditer(r'\["san-pham/([^"]+)", "((?:[^"\\]|\\.)*)", "((?:[^"\\]|\\.)*)"\]', js)}
order = ["g-fiber-complex", "tra-thao-moc", "jumstart", "combo-3-san-pham"]
for i, slug in enumerate(order):
    f = SITE / "san-pham" / f"{slug}.html"
    soup = BeautifulSoup(f.read_text(encoding="utf-8"), "html.parser")
    crumb = [txt(x) for x in soup.select(".breadcrumb span:not(.sep)")]
    price = soup.select_one(".pd-price")
    small = price.find("small")
    gia = txt(price).replace(txt(small), "").strip() if small else txt(price)
    thumbs = [absp(b["data-src"]) for b in soup.select(".pd-thumbs button")]
    d = {
        "ten": txt(soup.find("h1")),
        "nhom": txt(soup.select_one(".pd-info .tag")),
        "tieu_de_the": txt(soup.find("h1")),
        "tom_tat": txt(soup.select_one(".pd-sum")),
        "gia": gia,
        "gia_ghi_chu": txt(small),
        "anh_chinh": absp(soup.select_one(".pd-main img")["src"]),
        "anh_phu": thumbs[1:],
        "anh_mo_ta": soup.select_one(".pd-main img").get("alt", ""),
        "mo_ta_seo": soup.find("meta", attrs={"name": "description"})["content"],
        "tu_khoa": kw.get(f"{slug}.html", ""),
        "thu_tu": i + 1,
    }
    (OUT / f"{slug}.json").write_text(json.dumps(d, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    print("đã nhập sản phẩm:", slug, "| gia =", repr(gia))

# ---- 2. Dấu vùng ----
mark_div("blog/index.html", r'<div class="card-grid cols-3">', "BLOG-LIST")
home = (SITE / "index.html").read_text(encoding="utf-8")
if "<!--CMS:HOME-BLOG-->" not in home:
    i = home.index("Kiến thức hữu ích cho anh chị")
    j = home.index('<div class="card-grid cols-4">', i)
    # nth của khớp tương ứng
    nth = len(re.findall(r'<div class="card-grid cols-4">', home[: j])) + 1
    mark_div("index.html", r'<div class="card-grid cols-4">', "HOME-BLOG", nth)
mark_div("san-pham.html", r'<div class="pgrid">', "PRODUCT-LIST")
home = (SITE / "index.html").read_text(encoding="utf-8")
if "<!--CMS:HOME-PRODUCTS-->" not in home:
    nth = 1
    mark_div("index.html", r'<div class="pgrid">', "HOME-PRODUCTS", nth)

# main.js: khối tìm kiếm blog + sản phẩm
if "// CMS:SEARCH-BEGIN" not in js:
    lines = js.split("\n")
    first = next(i for i, l in enumerate(lines) if l.strip().startswith('["san-pham/'))
    last = max(i for i, l in enumerate(lines) if l.strip().startswith('["blog/'))
    # mọi mục san-pham/ và blog/ (trừ blog/index.html) đều nằm trong [first, last]
    block = lines[first : last + 1]
    keep = [l for l in block if not (l.strip().startswith('["san-pham/') or (l.strip().startswith('["blog/') and 'blog/index.html' not in l))]
    lines[first : last + 1] = ["    // CMS:SEARCH-BEGIN", "    // CMS:SEARCH-END"] + keep
    (SITE / "assets/js/main.js").write_text("\n".join(lines), encoding="utf-8")
    print("đã chèn dấu tìm kiếm; giữ lại", len(keep), "dòng tĩnh")
