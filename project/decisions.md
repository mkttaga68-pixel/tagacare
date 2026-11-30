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
- Trạng thái: **đề xuất AI, đang chờ phê duyệt** — anh Minh cần xác nhận/điều chỉnh danh sách
  này trước khi coi là backlog chính thức.

## DEC-004 (đang chờ) — Công nghệ/stack kỹ thuật cho website
- Trạng thái: **đang chờ** — chưa có đề xuất, chưa có quyết định. Chờ anh Minh xác nhận có
  source code sẵn hay không (xem `PROJECT_PROGRESS.md`).

## DEC-005 (đang chờ) — Có giữ lại công cụ tương tác (BMI, sàng lọc bệnh) và hệ thống tài
khoản người dùng từ site cũ không, và đưa vào giai đoạn nào?
- Trạng thái: **đang chờ**. Xem ghi chú cuối `backlog.md`.

## DEC-006 (đang chờ) — Xác minh quan hệ Nguyễn Trà Giang / ASLAN GLOBAL / các thương hiệu
sản phẩm khác (email liên hệ site cũ dùng domain "tagagroup")
- Trạng thái: **đang chờ**. Không được trình bày công khai cho đến khi xác minh (Phần 16
  master prompt).
