# Hướng dẫn sửa website bằng trang quản trị (Decap CMS)

## Mở trang quản trị (trên máy của anh)
1. Mở Terminal tại thư mục dự án, chạy: `npm run dev` (lần đầu cần `npm install`).
2. Mở trình duyệt: **http://localhost:8088/admin/** → bấm **Đăng nhập** (không cần mật khẩu, chỉ chạy trên máy).
3. Xem website thật: http://localhost:8088/ — Tổng quan tình trạng trang: http://localhost:8088/admin/tong-quan.html

## Sửa bài blog
- Chọn **Bài blog (Cẩm nang)** → bấm vào bài → sửa → **Công bố → Công bố ngay**.
- Bài mới: nút **+ bài blog**. Điền tiêu đề, ảnh đại diện, tóm tắt, nội dung. Muốn bài hiện ở Trang chủ thì bật "Hiện ở Trang chủ".
- Xóa bài: trong bài, nút **Xóa mục**. Trang HTML của bài tự bị xóa theo.
- Chèn ảnh vào nội dung: nút ảnh trong khung soạn → **Tải lên** hoặc chọn ảnh có sẵn.

## Sửa sản phẩm
- Chọn **Sản phẩm** → chọn sản phẩm → sửa tên, tóm tắt, giá, ghi chú quy cách, ảnh chính, ảnh phụ.
- Chưa sửa được: thành phần, cách dùng, FAQ, giấy tờ (nằm trong trang, chưa đưa vào CMS — kế hoạch 2.2).

## Ảnh
- Ảnh tải lên từ nút trong từng ô ảnh được lưu ở `site/assets/img/uploads/`. Nên dùng ảnh đã nén (dưới ~300 KB).

## Sau khi sửa
- Hệ thống tự dựng lại các trang trong vài giây. Muốn dựng thủ công: `npm run build`.
- Chưa tự đưa lên mạng: website chưa có hosting. Khi có hosting, cần đưa cả thay đổi này lên.
