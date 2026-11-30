# PROJECT_PROGRESS — Trạng thái dự án thực tế

**Cập nhật gần nhất:** 2026-11-30

## Giai đoạn hiện tại
Chưa vào Giai đoạn 1 (MVP) lập trình. Đang ở bước **M0/M1**: khởi tạo bộ não tri thức (hoàn
thành) và chờ anh Minh phê duyệt phạm vi/công nghệ trước khi bắt đầu lập trình.

## Mục tiêu giai đoạn hiện tại
Có một bộ não tri thức đầy đủ, phản ánh đúng hiện trạng, để phiên làm việc sau không phải giải
thích lại bối cảnh. Đạt được.

## Hiện trạng kỹ thuật (quan trọng — đọc trước khi giả định bất cứ điều gì về code)
- Thư mục làm việc (`blog NTG_phụ` trên Google Drive) **không phải git repository** và
  **không chứa source code website** nào. Trước khi phiên này bắt đầu, thư mục chỉ có:
  `.obsidian/` (cấu hình vault Obsidian) và `Chào mừng.md` (note mặc định khi tạo vault mới,
  chưa bị xóa).
- Do đó **chưa có chức năng nào** của website tồn tại để đánh giá đã hoàn thành / đã nghiệm
  thu — không có gì để báo cáo ở mục này ngoài việc xác nhận "chưa bắt đầu".

## Công việc đã hoàn thành (phiên 2026-11-30)
- Tiếp nhận & lưu MASTER PROMPT gốc vào `raw/`.
- Nghiên cứu thực tế (qua browser) 2 trang chủ: phanhongson.com.vn, nguyentragiang.vn → ghi
  vào `wiki/tom-tat-nguon/`.
- Dựng toàn bộ cấu trúc thư mục bộ não (raw/wiki/project/production) theo master prompt.
- Tạo CLAUDE.md và các file wiki cốt lõi (index, tong-quan, log).
- Tạo đầy đủ 13 file trong `project/`.

## Công việc đang làm
Không có — đang chờ phê duyệt (xem mục tiếp theo).

## Công việc chưa làm
Toàn bộ Giai đoạn 1 (MVP) trở đi — chưa bắt đầu lập trình bất kỳ phần nào.

## Công việc bị chặn
- Lập trình MVP bị chặn bởi: (1) chưa biết dùng source code sẵn có hay bắt đầu từ đầu, (2)
  chưa chọn công nghệ/stack, (3) thiếu dữ liệu sản phẩm thật.

## Lỗi đang tồn tại
Không có (chưa có code).

## Quyết định đang chờ anh Minh
DEC-003 (xác nhận backlog MVP đề xuất), DEC-004 (công nghệ/stack + vị trí source code hiện
có nếu có), DEC-005 (giữ công cụ tương tác/tài khoản người dùng từ site cũ không), DEC-006
(xác minh quan hệ thương hiệu Nguyễn Trà Giang/ASLAN GLOBAL). Xem `decisions.md`.

## Công việc ưu tiên tiếp theo (tối đa 5)
1. Anh Minh xác nhận có source code sẵn có không, và vị trí (nếu có).
2. Anh Minh xác nhận/điều chỉnh backlog MVP (REQ-001 → REQ-010 trong `backlog.md`).
3. Anh Minh chọn hướng công nghệ/stack (hoặc yêu cầu AI đề xuất phương án cụ thể).
4. Cung cấp hoặc xác nhận lại dữ liệu thật: tiểu sử Nguyễn Trà Giang, sản phẩm, thông tin
   liên hệ chính thức, quan hệ thương hiệu.
5. Sau khi có (1)-(4): AI bắt đầu dựng MVP theo quy trình Phần 13 master prompt.
