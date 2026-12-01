# Roadmap — Website Nguyễn Trà Giang

Nguồn: Phần 4 `raw/tai-lieu-du-an/master-prompt-ntg-project-brain-v2.md`. Giữ đúng 5 giai
đoạn do anh Minh định hướng; AI chưa đề xuất tách giai đoạn khác vì chưa có đủ dữ liệu
(công nghệ, nguồn lực, nội dung thật) để biện luận một cách chia tối ưu hơn.

## Giai đoạn 1 — MVP (website có thể dùng sớm) — **ƯU TIÊN CAO NHẤT, BẮT BUỘC**
Trang chủ, Header/Footer, menu, trang Giới thiệu, danh mục + chi tiết bài viết (có thể demo),
trang sản phẩm, trang thông tin chất lượng sản phẩm, trang liên hệ, trang quà tặng, biểu mẫu
thu thập thông tin, nút Zalo/Messenger/Hotline, giao diện di động, quản trị nội dung tối
thiểu cần thiết. Không chặn bởi hosting/VPS/Cloudflare.

## Giai đoạn 2 — Hoàn thiện hệ thống quản trị — **BẮT BUỘC, sau MVP**
Quản lý: bài viết, danh mục, trang, sản phẩm, hình ảnh, tài liệu chất lượng, FAQ, phản hồi
khách hàng, biểu mẫu, người dùng, phân quyền, chỉnh sửa không cần code.

## Giai đoạn 3 — Marketing và chuyển đổi — **có thể làm sau MVP+quản trị**
Hệ thống quà tặng, landing theo chiến dịch, theo dõi nguồn truy cập/hành vi, tối ưu biểu mẫu,
theo dõi chuyển đổi, tích hợp đo lường, tích hợp CRM (chỉ khi được phê duyệt), hỗ trợ Sales
chia sẻ nội dung.

## Giai đoạn 4 — SEO và phát triển nội dung — **có thể làm song song/sau GĐ3**
SEO nâng cao, schema, tối ưu tốc độ/tìm kiếm, liên kết nội bộ, cụm chủ đề, phân tích hiệu suất
nội dung.

## Giai đoạn 5 — Bảo mật và mở rộng — **có thể làm sau, trước khi lên hạ tầng chính thức**
Sao lưu, khôi phục, giám sát, kiểm tra bảo mật nâng cao, tối ưu CSDL, chuẩn bị hạ tầng triển
khai chính thức.

## Phụ thuộc giữa các giai đoạn
- GĐ2 phụ thuộc GĐ1 (cần có nội dung/trang để quản trị).
- GĐ3 phụ thuộc GĐ1 (cần có form/trang để đo chuyển đổi); không phụ thuộc chặt vào GĐ2.
- GĐ4 có thể bắt đầu sớm một phần (cấu trúc URL, heading) ngay từ GĐ1, nhưng tối ưu nâng cao
  chờ nội dung thật ổn định.
- GĐ5 nên làm trước khi đưa lên hạ tầng/tên miền chính thức, không bắt buộc trước đó.

## Thời gian & rủi ro
Chưa đủ dữ liệu (công nghệ chọn, nhân lực, nội dung thật có sẵn bao nhiêu) để ước lượng thời
gian cụ thể — sẽ cập nhật khi anh Minh phê duyệt công nghệ/stack và phạm vi MVP chi tiết (xem
`decisions.md` mục đang chờ phê duyệt).

## Kế hoạch chi tiết Giai đoạn 2 (DEC-010, Decap CMS)
- **2.1 (làm 2026-12-01)** Tách nội dung ra file dữ liệu + script dựng + Decap CMS cục bộ: sửa bài blog (12 bài), sản phẩm (4, các trường chính), ảnh (thư viện media).
- **2.2** Đưa thêm vào CMS: các mục chi tiết sản phẩm (thành phần/cách dùng/FAQ), câu chuyện khách hàng/video, trang giới thiệu, chính sách.
- **2.3** Lưu lead thật (Google Sheet/CRM) + hiển thị trong trang quản trị (cần anh chọn nơi lưu).
- **2.4** Triển khai trực tuyến: tạo repo GitHub, hosting có đăng nhập cho CMS, phân quyền người dùng.
