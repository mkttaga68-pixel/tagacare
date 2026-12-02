#!/usr/bin/env python3
"""Nhập MỘT LẦN: tách 12 bài blog HTML hiện có thành file Markdown trong site/content/blog/
và chèn dấu vùng <!--CMS:BODY--> vào HTML. Sau đó dùng `npm run build` để dựng lại.
Chạy lại an toàn: bài đã có dấu vùng sẽ bị bỏ qua."""
import json, re, sys, html
from pathlib import Path
from bs4 import BeautifulSoup, NavigableString, Tag

ROOT = Path(__file__).resolve().parent.parent
SITE = ROOT / "site"
BLOG = SITE / "blog"
OUT = SITE / "content" / "blog"
OUT.mkdir(parents=True, exist_ok=True)

SIMPLE_INLINE = {"strong", "em", "b", "i"}


def esc(t):
    t = t.replace("\\", "\\\\")
    for ch in "*_[]":
        t = t.replace(ch, "\\" + ch)
    return t.replace("<", "&lt;")


def inline(node):
    out = ""
    for c in node.children:
        if isinstance(c, NavigableString):
            out += esc(str(c))
        elif c.name in ("strong", "b") and not c.attrs:
            out += "**" + inline(c).strip() + "**" + (" " if str(c.string or "").endswith(" ") else "")
        elif c.name in ("em", "i") and not c.attrs:
            out += "*" + inline(c).strip() + "*"
        elif c.name == "a" and list(c.attrs) == ["href"]:
            out += "[" + inline(c) + "](" + c["href"] + ")"
        elif c.name == "br" and not c.attrs:
            out += "<br>"
        else:
            out += str(c)
    return out


def is_plain(tag):
    return not tag.attrs


def ul(tag, depth=0):
    lines = []
    ordered = tag.name == "ol"
    n = 0
    for li in tag.find_all("li", recursive=False):
        n += 1
        mark = f"{n}. " if ordered else "- "
        pad = " " * len(mark)
        text = ""
        subs = []
        for c in li.children:
            if isinstance(c, Tag) and c.name in ("ul", "ol") and is_plain(c):
                subs.append(ul(c, depth + 1))
            elif isinstance(c, Tag) and c.name in ("p", "div", "figure", "img", "table"):
                text += str(c)
            else:
                text += inline(BeautifulSoup(f"<x>{c}</x>", "html.parser").x) if isinstance(c, Tag) else esc(str(c))
        text = re.sub(r"\s+", " ", text).strip()
        block = mark + text
        for s in subs:
            block += "\n" + "\n".join(pad + l for l in s.split("\n"))
        lines.append(block)
    return "\n".join(lines)


def to_md(fragment):
    soup = BeautifulSoup(fragment, "html.parser")
    blocks = []
    for n in soup.children:
        if isinstance(n, NavigableString):
            if str(n).strip():
                blocks.append(esc(str(n).strip()))
            continue
        if n.name == "p" and is_plain(n):
            blocks.append(re.sub(r"\s+", " ", inline(n)).strip())
        elif n.name in ("h2", "h3", "h4") and is_plain(n):
            blocks.append("#" * int(n.name[1]) + " " + re.sub(r"\s+", " ", inline(n)).strip())
        elif n.name in ("ul", "ol") and is_plain(n):
            blocks.append(ul(n))
        else:
            blocks.append(str(n))
    return "\n\n".join(b for b in blocks if b) + "\n"


def txt(el):
    return re.sub(r"\s+", " ", el.get_text(" ", strip=True)) if el else ""


def rel_to_abs(p):
    return re.sub(r"^(\.\./)+", "/", p) if p else p


# ---- Thẻ trong blog/index.html (thứ tự, tóm tắt, ảnh, nhóm) ----
idx = BeautifulSoup((BLOG / "index.html").read_text(encoding="utf-8"), "html.parser")
cards = {}
order = []
for i, card in enumerate(idx.select(".post-card")):
    a = card.find("a")
    href = a["href"]
    img = card.find("img")
    pb = card.select_one(".post-body")
    cards[href] = {
        "order": i + 1,
        "cat": card.get("data-cat", ""),
        "img": rel_to_abs(img["src"]),
        "alt": img.get("alt", ""),
        "pos": re.sub(r"^object-position:\s*", "", img.get("style", "")).rstrip(";") if "object-position" in img.get("style", "") else "",
        "tag": txt(pb.select_one(".tag")),
        "title": txt(pb.find("h3")),
        "sum": txt(pb.find("p")),
    }
# ---- Bài hiện ở trang chủ ----
home = BeautifulSoup((SITE / "index.html").read_text(encoding="utf-8"), "html.parser")
home_hrefs = []
for h in home.select(".post-card a[href^='blog/']"):
    f = h["href"][len("blog/"):]
    if f not in home_hrefs:
        home_hrefs.append(f)
# ---- Từ khóa tìm kiếm ----
js = (SITE / "assets/js/main.js").read_text(encoding="utf-8")
kw = {m.group(1): m.group(3) for m in re.finditer(r'\["blog/([^"]+)", "((?:[^"\\]|\\.)*)", "((?:[^"\\]|\\.)*)"\]', js)}


def yq(s):
    return json.dumps(s, ensure_ascii=False)


n_done = 0
for f in sorted(BLOG.glob("*.html")):
    if f.name == "index.html":
        continue
    raw = f.read_text(encoding="utf-8")
    if "<!--CMS:BODY-->" in raw:
        print("bỏ qua (đã nhập):", f.name)
        continue
    soup = BeautifulSoup(raw, "html.parser")
    if not soup.select(".breadcrumb span") or 'class="related"' not in raw:
        print("bỏ qua (bài demo cũ, khác cấu trúc):", f.name)
        continue
    h1 = soup.select_one("article h1")
    h1_html = h1.decode_contents()
    meta_desc = soup.find("meta", attrs={"name": "description"})["content"]
    cat_label = txt(soup.select_one(".article-meta .cat"))
    crumb = txt(soup.select(".breadcrumb span")[-1])
    m = re.search(r"</h1>(.*?)(<section class=\"related\">)", raw, re.S)
    if not m:
        print("KHÔNG tìm thấy vùng bài:", f.name)
        continue
    body_html = m.group(1)
    # phần "Quay lại" + sau related không nằm trong vùng body
    md_body = to_md(body_html)
    card = cards.get(f.name)
    d = {
        "tieu_de": html.unescape(re.sub(r"<[^>]+>", "", h1_html)).strip(),
        "tieu_de_ngan": crumb,
        "tieu_de_the": card["title"] if card else html.unescape(re.sub(r"<[^>]+>", "", h1_html)).strip(),
        "danh_muc": cat_label,
        "nhom": card["cat"] if card else "",
        "mo_ta_seo": meta_desc,
        "tom_tat": card["sum"] if card else "",
        "anh": card["img"] if card else "",
        "anh_mo_ta": card["alt"] if card else "",
        "anh_vi_tri": card["pos"] if card else "",
        "thu_tu": card["order"] if card else 99,
        "hien_o_blog": bool(card),
        "hien_o_trang_chu": f.name in home_hrefs,
        "thu_tu_trang_chu": (home_hrefs.index(f.name) + 1) if f.name in home_hrefs else 99,
        "tu_khoa": kw.get(f.name, ""),
        "thoi_gian_doc": "",
    }
    fm = "---\n" + "\n".join(f"{k}: {yq(v) if isinstance(v, str) else json.dumps(v)}" for k, v in d.items()) + "\n---\n\n"
    (OUT / (f.stem + ".md")).write_text(fm + md_body, encoding="utf-8")
    new_raw = raw[: m.start(1)] + "\n<!--CMS:BODY-->\n" + body_html.strip("\n") + "\n<!--/CMS:BODY-->\n" + raw[m.end(1):]
    # ghi chú: vùng sẽ được build.js ghi lại từ Markdown
    f.write_text(new_raw, encoding="utf-8")
    n_done += 1
    print("đã nhập:", f.name)
print("Xong", n_done, "bài.")
