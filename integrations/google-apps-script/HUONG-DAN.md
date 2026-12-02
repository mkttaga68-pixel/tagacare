# Nối form website với Google Sheet (Apps Script) — làm 1 lần, khoảng 5 phút

Làm bằng **tài khoản Google đang sở hữu Sheet "DATA WEB tagacare.com"**.

1. Mở Google Sheet → menu **Tiện ích mở rộng → Apps Script**.
2. Xóa code mẫu, **dán toàn bộ** nội dung file `Code.gs` (cùng thư mục này) → bấm 💾 Lưu.
3. Bấm **Triển khai → Tùy chọn triển khai mới** → biểu tượng bánh răng chọn **Ứng dụng web**:
   - *Thực thi bằng tư cách*: **Tôi**
   - *Người có quyền truy cập*: **Bất kỳ ai**
   - Bấm **Triển khai** → cấp quyền khi Google hỏi (Chọn tài khoản → Nâng cao → Tiếp tục → Cho phép).
4. Sao chép **URL ứng dụng web** (dạng `https://script.google.com/macros/s/.../exec`).
5. Mở trang quản trị `/admin/` → **Cài đặt → Tích hợp Google Sheets** → dán URL → Công bố. Nếu không chạy `npm run dev`, chạy `npm run build`.
6. Mở `/admin/tong-quan.html` → khung "Kết nối Google Sheets" → **Kiểm tra kết nối** → **Gửi thử**. Kiểm tra Sheet có dòng "TEST - XÓA DÒNG NÀY" rồi xóa dòng đó.

## Cần biết
- Script **không ghi đè** dữ liệu cũ. Nếu tab `Trang tính1` đang trống hoàn toàn, lần gửi đầu tiên tự tạo dòng tiêu đề 21 cột; nếu đã có dữ liệu/tiêu đề, script chỉ thêm dòng ở cuối (khi đó anh báo em để ánh xạ đúng cột).
- Tab **Nhật ký đồng bộ** tự tạo, ghi mọi lần nhận (thành công / trùng / spam / lỗi).
- **Sửa code về sau:** sau khi dán code mới, phải **Triển khai → Quản lý bản triển khai → Sửa → Phiên bản mới**, URL giữ nguyên.
- Thu hồi quyền: Google Account → Bảo mật → Ứng dụng của bên thứ ba, hoặc xóa bản triển khai trong Apps Script.
- URL `/exec` công khai (bắt buộc để website gọi được). Đã chặn: ô bẫy spam, kiểm tra tên/SĐT phía máy chủ, chống trùng, chặn công thức Sheets. Nếu bị spam, báo em để thêm lớp chặn.

## Bật Dashboard Marketing (làm sau khi có bản `Code.gs` mới)
1. Trong Apps Script: dán lại **toàn bộ** `Code.gs` mới (thay code cũ) → Lưu.
2. Bấm bánh răng **Cài đặt dự án** (cột trái) → kéo xuống **Thuộc tính tập lệnh** → **Thêm thuộc tính**: tên `ADMIN_KEY`, giá trị là một chuỗi bí mật dài do anh đặt (VD 20 ký tự ngẫu nhiên) → Lưu.
3. Cùng Cài đặt dự án: kiểm tra **Múi giờ** là `(GMT+07:00) Bangkok, Hanoi, Jakarta` (để "hôm nay" tính đúng giờ Việt Nam).
4. **Triển khai → Quản lý bản triển khai → ✏️ Sửa → Phiên bản: Phiên bản mới → Triển khai.** (URL giữ nguyên.)
5. Mở `/admin/marketing.html` → nhập `ADMIN_KEY` → xem số liệu.
- Báo cáo chỉ trả số liệu gộp (không có tên/SĐT). Chưa đặt `ADMIN_KEY` thì báo cáo tự tắt.
- `ADMIN_KEY` chỉ lưu trong trình duyệt của anh trong phiên làm việc, không nằm trong website công khai.
