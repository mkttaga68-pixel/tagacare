---
tieu_de: "Tổng quan dự án Website Nguyễn Trà Giang"
loai: "tong-quan"
ngay_tao: "2026-11-30"
ngay_cap_nhat: "2026-11-30"
nguon:
  - "master-prompt-ntg-project-brain-v2.md"
trang_thai: "da-xac-minh"
tags:
  - "tong-quan"
  - "website"
  - "nguyen-tra-giang"
---

# Tổng quan dự án

## Dự án là gì

Xây dựng Website Nguyễn Trà Giang — tài sản Marketing dài hạn cho thương hiệu cá nhân Nguyễn
Trà Giang (nền tảng nội dung sức khỏe/làm đẹp + giới thiệu sản phẩm + xây niềm tin + hỗ trợ
chuyển đổi khách hàng). Không phải trang giới thiệu đơn thuần, không phải trang bán hàng đơn
thuần.

Người quyết định cuối cùng: **anh Nguyễn Hữu Quang Minh**. AI (phiên Claude Code) đóng 7 vai
trò: Knowledge Manager, Project Architect, Project Manager, Business Analyst, Technical Lead,
Quality Assurance, Cost Optimizer — xem [[vai-tro-ai]].

## Hành trình khách hàng mục tiêu

Sales gửi link qua Messenger/Zalo → khách vào web tìm hiểu Nguyễn Trà Giang, đọc nội dung,
kiểm tra sản phẩm & tài liệu chất lượng, đọc phản hồi đã xác minh → liên hệ lại tư vấn hoặc để
lại thông tin. Ưu tiên: độ tin cậy, minh bạch, chuyên nghiệp, mobile-first, dễ tìm kiếm, hỗ trợ
Sales chia sẻ đúng nội dung. (Nguồn: master-prompt-ntg-project-brain-v2.md, Phần 2)

## Hai nguồn tham khảo — vai trò khác nhau, không trộn lẫn

| Nguồn | Vai trò | Wiki chi tiết |
|---|---|---|
| phanhongson.com.vn | Tham khảo GIAO DIỆN/bố cục/UX (không sao chép nội dung) | [[phanhongson-com-vn]] |
| nguyentragiang.vn | Tham khảo THƯƠNG HIỆU/nội dung/tài sản hiện có | [[nguyen-tra-giang-vn]] |

## Chiến lược triển khai: 5 giai đoạn, ưu tiên vận hành sớm

1. **MVP** — website dùng được sớm nhất, nội dung demo được phép nhưng phải đánh dấu rõ.
2. **Hệ thống quản trị** — CMS đầy đủ cho bài viết, sản phẩm, tài liệu, FAQ, phản hồi...
3. **Marketing & chuyển đổi** — quà tặng, landing theo chiến dịch, tracking, CRM (khi được
   duyệt).
4. **SEO & nội dung** — SEO nâng cao, schema, tốc độ, cụm chủ đề.
5. **Bảo mật & mở rộng** — backup, giám sát, hạ tầng chính thức.

Chi tiết: [[roadmap]] (project/roadmap.md), [[backlog]] (project/backlog.md).

## Hiện trạng kỹ thuật (quan trọng)

Thư mục làm việc hiện tại **không chứa source code website** — chỉ là một vault Obsidian mới
tạo (xem project/PROJECT_PROGRESS.md mục "Hiện trạng kỹ thuật"). Do đó Giai đoạn E (phân tích
website thực tế) của master prompt **chưa thể thực hiện** cho đến khi anh Minh cung cấp vị trí
source code thật (nếu đã có) hoặc xác nhận bắt đầu từ đầu.

## Nguyên tắc bất biến cần nhớ ở mọi phiên sau

- Không bịa thành tích/bằng cấp/chứng nhận/phản hồi khách hàng (Phần 16).
- Phân biệt rõ 3 "thực thể": Nguyễn Trà Giang (KOL cá nhân) / ASLAN GLOBAL / các thương hiệu
  sản phẩm — không tự gộp khi chưa xác minh quan hệ.
- Không đưa hosting/VPS/Cloudflare thành điều kiện bắt buộc của MVP.
- Không tự chuyển quyết định AI đề xuất thành quyết định chính thức — chỉ anh Minh phê duyệt.
- Bắt đầu mỗi phiên mới bằng cách đọc CLAUDE.md + wiki/index.md + wiki/tong-quan.md +
  project/PROJECT_PROGRESS.md trước khi làm bất cứ việc gì khác.
