# Architecture — Kiến trúc kỹ thuật

## Trạng thái hiện tại
**Chưa có source code, chưa chọn công nghệ/stack.** Thư mục làm việc hiện tại
(`blog NTG_phụ`) đang được dùng làm nơi đặt bộ não tri thức (raw/wiki/project/production)
theo đúng kiến trúc 5 tầng trong master prompt — xem [[tong-quan]] mục "Kiến trúc bộ não".
Tầng "source code" (tầng 5) chưa tồn tại và sẽ được bổ sung khi anh Minh quyết định công
nghệ/stack và cung cấp source code hiện có (nếu có) hoặc phê duyệt bắt đầu từ đầu.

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
