# Test Plan

## Kết quả kiểm thử thực tế — MVP tĩnh (2026-11-30)
Thực hiện bằng cách chạy `python3 -m http.server` phục vụ `site/` và mở qua trình duyệt
(desktop + mobile 375×812 giả lập):
- ✅ Tất cả trang chính (index, gioi-thieu, san-pham, chat-luong, lien-he, qua-tang, blog/index,
  blog/bai-viet-demo-1, 6 trang chinh-sach) load được, không lỗi console.
- ✅ CSS áp dụng đúng (không áp dụng khi mở trực tiếp bằng `file://` qua snapshot của trình
  duyệt trong phiên này — cần server/hosting thật để xem đúng; ghi chú vào Risk nếu cần).
- ✅ Responsive: kiểm tra 375px — menu hamburger ẩn/hiện đúng, sticky CTA cố định đáy, nội
  dung không tràn ngang.
- ✅ Menu mobile: bấm icon ☰ mở/đóng đúng.
- ✅ Form lead (trang chủ): submit thiếu tên → báo lỗi đúng dòng "Vui lòng nhập họ tên."; số
  điện thoại sai định dạng → báo lỗi đúng; đủ thông tin hợp lệ → hiện thông báo thành công
  (có ghi rõ đây là DEMO, chưa lưu dữ liệu thật).
- ⚠️ **Chưa kiểm thử**: thiết bị di động thật (chỉ giả lập trong trình duyệt), trình duyệt
  khác ngoài engine của Claude Browser, tốc độ tải trên mạng di động thật, SEO/schema, màn
  hình rất nhỏ (<375px) hoặc rất lớn (>1440px), toàn bộ liên kết nội bộ (đã rà soát bằng mắt,
  chưa chạy link-checker tự động).
- ❌ **Không áp dụng được (chưa có backend)**: lưu dữ liệu form thật, chống spam thật, gửi
  ebook tự động.

Chưa có gì khác để kiểm thử ngoài phần trên. Khi MVP bắt đầu được lập trình, áp dụng theo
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

## Kết quả kiểm thử thực tế — phiên tiếp (2026-11-30)
- ✅ Rà soát link nội bộ toàn bộ `site/` (script kiểm tra tự động) — không phát hiện link
  hỏng.
- ✅ Form lead trên trang Liên hệ (`lien-he.html`) — submit hợp lệ, hiện thông báo thành công
  demo đúng như trang chủ.
- ✅ Sau khi đổi màu chủ đạo (DEC-008): kiểm tra lại trang chủ, sản phẩm, blog, bài viết demo
  qua browser pane (desktop + mobile) — không còn sót màu cũ, độ tương phản nút/chữ ổn.
- ✅ Nav 7 mục (thêm "Câu chuyện khách hàng"): kiểm tra mobile (menu hamburger mở đủ 7 mục) và
  desktop 1200px (hiển thị 1 dòng, không tràn).
- ✅ Trang mới `cau-chuyen-khach-hang.html` load đúng, demo-banner hiển thị, không lỗi console.
- ⚠️ Vẫn chưa kiểm thử: thiết bị di động thật, trình duyệt khác ngoài Claude Browser, SEO/
  schema, màn hình rất nhỏ/rất lớn.
