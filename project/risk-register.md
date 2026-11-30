# Risk Register

| Mã | Rủi ro | Tác động | Khả năng | Giảm thiểu | Trạng thái |
|---|---|---|---|---|---|
| R-001 | Thư mục làm việc hiện chưa có source code; nếu site cũ nguyentragiang.vn thực ra có source riêng ở nơi khác mà không được cung cấp, có thể dẫn đến làm lại từ đầu không cần thiết hoặc tạo 2 dự án song song | Cao | Trung bình | Hỏi rõ anh Minh vị trí source code hiện có trước khi code (DEC-004) | Mở |
| R-002 | Nội dung/tiểu sử Nguyễn Trà Giang trên site cũ chưa được xác minh độc lập (thành tích, follower, bằng cấp) | Trung bình | Trung bình | Xác nhận lại với anh Minh trước khi đưa vào site mới; không coi là dữ kiện mặc định | Mở |
| R-003 | Thiếu dữ liệu sản phẩm thật (REQ-004) có thể làm MVP phải dùng toàn demo, giảm giá trị thực tế ban đầu | Trung bình | Cao | Dùng demo có đánh dấu rõ cho MVP; ưu tiên thu thập dữ liệu sản phẩm thật sớm | Mở |
| R-004 | Nhầm lẫn giữa thương hiệu Nguyễn Trà Giang / ASLAN GLOBAL / thương hiệu sản phẩm khác khi viết nội dung | Cao (pháp lý/thương hiệu) | Trung bình | Xác minh quan hệ (DEC-006) trước khi công bố bất kỳ nội dung gộp thương hiệu | Mở |
| R-005 | Nội dung sức khỏe/TPCN dễ vi phạm quy định quảng cáo nếu không kiểm soát (công dụng, cam kết kết quả) | Cao | Trung bình | Luôn kèm disclaimer; không khẳng định công dụng/kết quả chưa có giấy xác nhận | Mở |
| R-006 | Chưa chọn công nghệ/stack có thể dẫn đến chọn sai, phải viết lại khi lên hạ tầng chính thức | Trung bình | Thấp (nếu tuân nguyên tắc kiến trúc) | Áp dụng nguyên tắc trong `architecture.md`; phê duyệt trước khi code (DEC-004) | Mở |
