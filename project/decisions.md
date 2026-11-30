# Decisions — Quyết định dự án

Mỗi quyết định: mã, ngày, nội dung, lý do, phương án xem xét, phương án chọn, tác động, người
phê duyệt, trạng thái (đã phê duyệt / đang chờ / đề xuất AI / đã thay thế / không còn áp
dụng).

## DEC-001 — Thiết lập bộ não theo kiến trúc 5 tầng (raw/wiki/project/production/source)
- Ngày: 2026-11-30. Nội dung: tổ chức toàn bộ tri thức & điều hành dự án trong thư mục làm
  việc hiện tại theo cấu trúc master prompt quy định.
- Lý do: yêu cầu trực tiếp, rõ ràng của anh Minh trong master prompt.
- Người phê duyệt: anh Nguyễn Hữu Quang Minh (qua chỉ thị trực tiếp).
- Trạng thái: **đã phê duyệt** (chỉ thị gốc).

## DEC-002 — Chia roadmap thành 5 giai đoạn như master prompt quy định (không đổi)
- Ngày: 2026-11-30. Lý do: giữ đúng chỉ định gốc; AI chưa có đủ dữ liệu để đề xuất cách chia
  khác tốt hơn.
- Trạng thái: **đã phê duyệt** (chỉ thị gốc).

## DEC-003 (đề xuất AI) — Backlog MVP khởi điểm (REQ-001 → REQ-010)
- Ngày: 2026-11-30. Nội dung: danh sách 10 yêu cầu MVP trong `backlog.md`.
- Lý do: suy ra từ Phần 4 master prompt + nghiên cứu 2 site tham khảo.
- Trạng thái: **đã phê duyệt** (anh Minh: "Duyệt, bắt đầu MVP", 2026-11-30). Vẫn có thể điều
  chỉnh nếu phát hiện thiếu/sai khi triển khai thực tế.

## DEC-004 — Công nghệ/stack kỹ thuật cho MVP: static HTML/CSS/JS (không cần server/DB)
- Ngày: 2026-11-30. Nội dung: xây MVP bằng HTML/CSS thuần + Tailwind CDN + JS thuần, không
  framework, không build step, không backend. Dữ liệu bài viết/sản phẩm demo lưu dạng file
  JSON riêng trong `site/content/` để dễ migrate sang CMS thật ở Giai đoạn 2.
- Lý do: (1) anh Minh đã duyệt "bắt đầu MVP" nhưng chưa xác nhận có source code cũ ở đâu khác
  hay không, và môi trường làm việc hiện tại không có PHP/MySQL (không cài được WordPress —
  dù site cũ nguyentragiang.vn có dấu hiệu dùng WordPress/WooCommerce/Elementor); (2) nguyên
  tắc "không bắt buộc hosting/VPS để hoàn thành MVP" + "ưu tiên vận hành sớm"; (3) HTML tĩnh
  xem được ngay trong trình duyệt, không cần hạ tầng, và có thể deploy lên bất kỳ hosting nào
  sau này mà không viết lại — thỏa nguyên tắc kiến trúc trong `architecture.md`.
- Phương án đã xem xét: (a) WordPress (giống site cũ, lợi cho Giai đoạn 2 nhưng cần PHP/MySQL
  — môi trường hiện tại không có); (b) Next.js/React (mạnh nhưng dư thừa cho MVP tĩnh, cần
  build step); (c) **HTML/CSS/JS tĩnh (đã chọn)**.
- Tác động: khi vào Giai đoạn 2 (CMS), cần chọn CMS thật (WordPress, hoặc headless CMS) và
  migrate nội dung từ `site/content/*.json` — không phải viết lại giao diện vì HTML/CSS giữ
  nguyên được.
- Người phê duyệt: đề xuất AI, được anh Minh chấp thuận gián tiếp qua lệnh "Duyệt, bắt đầu
  MVP" (2026-11-30) sau khi đã được trình bày là việc cần quyết (mục 13 báo cáo Giai đoạn F).
- Trạng thái: **đã phê duyệt** (có thể xem lại nếu anh Minh muốn đổi hướng công nghệ).

## DEC-005 (đang chờ) — Có giữ lại công cụ tương tác (BMI, sàng lọc bệnh) và hệ thống tài
khoản người dùng từ site cũ không, và đưa vào giai đoạn nào?
- Trạng thái: **đang chờ**. Xem ghi chú cuối `backlog.md`.

## DEC-006 (đang chờ) — Xác minh quan hệ Nguyễn Trà Giang / ASLAN GLOBAL / các thương hiệu
sản phẩm khác (email liên hệ site cũ dùng domain "tagagroup")
- Trạng thái: **đang chờ**. Không được trình bày công khai cho đến khi xác minh (Phần 16
  master prompt).
