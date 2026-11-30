# Requirements — Tổng hợp yêu cầu nghiệp vụ & chức năng

Chi tiết từng yêu cầu nằm ở `backlog.md` (mã REQ-xxx). File này tổng hợp yêu cầu ở mức
nghiệp vụ, rút ra từ master prompt (Phần 2–4) — chưa phải danh sách do anh Minh tự liệt kê
từng dòng, cần xác nhận.

## Yêu cầu nghiệp vụ (business requirements)
- Khách hàng phải nhận biết được Nguyễn Trà Giang là ai và lĩnh vực hoạt động trong lần truy
  cập đầu tiên (thường đến từ link Sales gửi).
- Website phải cho khách tự kiểm chứng được thông tin chất lượng sản phẩm (giấy tờ, minh
  chứng) trước khi liên hệ mua.
- Website phải có cơ chế thu thập thông tin khách hàng (lead) ở nhiều điểm chạm, không chỉ 1
  form duy nhất.
- Nội dung phải hỗ trợ được Sales: có thể gửi link cụ thể (bài viết/sản phẩm/trang) cho khách.
- Không có khu vực quan trọng để trống khi thiếu nội dung — dùng demo có đánh dấu.

## Yêu cầu chức năng (functional requirements) — xem backlog.md
REQ-001 đến REQ-010 (Giai đoạn 1/MVP). Các yêu cầu Giai đoạn 2–5 sẽ được thêm vào backlog khi
anh Minh phê duyệt phạm vi MVP và bắt đầu lập kế hoạch giai đoạn tiếp theo.

## Yêu cầu phi chức năng (non-functional)
- Mobile-first, tốc độ tải hợp lý trên mạng di động.
- Tính minh bạch/pháp lý: disclaimer y khoa/TPCN bắt buộc ở các trang nội dung sức khỏe và
  phản hồi khách hàng (tham khảo [[phanhongson-com-vn]] mục 3 khối 8; kế thừa disclaimer đã
  có trên [[nguyen-tra-giang-vn]]).
- Không phụ thuộc bắt buộc vào hosting/VPS/Cloudflare để hoàn thành MVP, nhưng kiến trúc phải
  cho phép triển khai lên hạ tầng chính thức sau mà không viết lại toàn bộ.

## Thông tin còn thiếu, cần anh Minh xác nhận
1. Công nghệ/stack sẽ dùng để xây website (chưa được chỉ định trong master prompt).
2. Vị trí source code hiện có (nếu đã có) — thư mục làm việc hiện tại trống.
3. Dữ liệu sản phẩm thật (tên, giá, giấy công bố, mô tả).
4. Xác nhận lại tiểu sử/thành tích Nguyễn Trà Giang trước khi công bố.
5. Quan hệ chính thức giữa Nguyễn Trà Giang / ASLAN GLOBAL / các thương hiệu sản phẩm khác.
