# Test Plan

Chưa có gì để kiểm thử (chưa có source code). Khi MVP bắt đầu được lập trình, áp dụng theo
Phần 13 bước 5 master prompt — kiểm tra theo phạm vi thay đổi:

- Chức năng đúng như tiêu chí nghiệm thu (`acceptance-criteria.md`).
- Giao diện đúng thiết kế đã chốt (`wiki/thiet-ke/` khi có).
- Responsive — bắt buộc kiểm trên di động thật hoặc emulator, không chỉ desktop.
- Biểu mẫu: nhập liệu, validate, lưu dữ liệu thật, thông báo thành công/lỗi.
- Đọc/sửa dữ liệu, quyền truy cập (khi có CMS/tài khoản).
- Liên kết không gãy (nội bộ + ra kênh Zalo/Messenger/Facebook/YouTube thật).
- Hiệu năng tải trang cơ bản.
- Không có lỗi console nghiêm trọng.
- Hồi quy: kiểm tra chức năng liên quan không bị ảnh hưởng sau mỗi thay đổi.

Không đánh dấu "đã kiểm thử" trong `PROJECT_PROGRESS.md` nếu chưa thực hiện bước tương ứng ở
trên.
