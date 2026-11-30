# Architecture — Kiến trúc kỹ thuật

## Trạng thái hiện tại (cập nhật 2026-11-30 sau khi anh Minh duyệt "bắt đầu MVP")
**Đã có khung MVP** tại `site/` — HTML/CSS/JS tĩnh, không build step, không backend (xem
DEC-004 trong `decisions.md`). Đã kiểm thử render thực tế qua local static server + browser
(desktop và mobile 375px) — xem `test-plan.md` kết quả.

```
site/
├── index.html, gioi-thieu.html, san-pham.html, chat-luong.html, lien-he.html, qua-tang.html
├── blog/index.html, blog/bai-viet-demo-1.html
├── chinh-sach/{bao-mat,doi-tra,giao-hang,thanh-toan,bao-hanh,dieu-khoan}.html
├── assets/css/style.css   — design tokens + component CSS, mobile-first
└── assets/js/main.js      — toggle menu mobile, validate + demo-submit lead form
```

Dữ liệu sản phẩm/bài viết hiện nhúng trực tiếp trong HTML (đã đánh dấu DEMO) — khi có dữ liệu
thật và/hoặc chuyển sang CMS (Giai đoạn 2), sẽ tách ra file dữ liệu riêng để không phải viết
lại giao diện.

## Nguyên tắc kiến trúc (áp dụng khi bắt đầu code)
- Kiến trúc phải cho phép triển khai lên hosting/VPS/Cloudflare chính thức sau mà **không
  phải viết lại toàn bộ** — tức tránh các lựa chọn chỉ chạy được trên một nền tảng đặc thù
  không thể migrate.
- Không tạo một dự án website thứ hai song song nếu sau này phát hiện site cũ
  (nguyentragiang.vn) có source code sẵn — phải thích nghi với source có sẵn, không áp đặt
  cấu trúc mới đè lên.
- CMS/quản trị nội dung không cần code (đáp ứng Giai đoạn 2) nên được tính đến từ khi chọn
  stack ở MVP, tránh phải viết lại khi chuyển sang Giai đoạn 2.

## Quyết định kiến trúc đang chờ phê duyệt
Xem `decisions.md` — mục "Đang chờ phê duyệt": lựa chọn CMS/framework, hosting tạm cho giai
đoạn phát triển (môi trường hiện tại, không bắt buộc VPS/Cloudflare).

## Việc cần làm trước khi viết dòng code đầu tiên
1. Anh Minh xác nhận: dùng source code đã có (cung cấp vị trí) hay bắt đầu từ đầu.
2. Nếu bắt đầu từ đầu: AI đề xuất 1–2 lựa chọn công nghệ phù hợp MVP + lý do, trình anh Minh
   chọn (sẽ ghi vào `decisions.md` sau khi anh Minh duyệt — AI không tự chọn thay).
