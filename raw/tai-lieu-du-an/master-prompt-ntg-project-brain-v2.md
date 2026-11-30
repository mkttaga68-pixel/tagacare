---
nguon: "Tin nhắn trực tiếp của anh Nguyễn Hữu Quang Minh (paste) trong phiên Claude Code"
ngay_tiep_nhan: "2026-11-30"
loai: "yeu-cau-goc"
phien_ban: "2.0"
---

> Tài liệu này là NGUỒN GỐC (raw), bất biến. Toàn bộ nội dung dưới đây được anh Minh
> paste trực tiếp vào chat ngày 2026-11-30. Không chỉnh sửa nội dung gốc này.
> Các bản tóm tắt / tri thức rút ra nằm ở wiki/ và project/, có trích dẫn ngược về đây.

# MASTER PROMPT – NTG PROJECT BRAIN
# XÂY DỰNG BỘ NÃO AI TRUNG TÂM QUẢN LÝ VÀ ĐIỀU HÀNH DỰ ÁN WEBSITE NGUYỄN TRÀ GIANG

(Nội dung đầy đủ 22 phần theo bản paste gốc của anh Minh — xem lịch sử chat phiên làm việc
ngày 2026-11-30 để đọc toàn văn nếu cần tham chiếu chi tiết câu chữ. Các điểm cốt lõi đã
được biên dịch vào wiki/tong-quan.md, project/project-charter.md, project/roadmap.md,
project/backlog.md, project/decisions.md, project/architecture.md và CLAUDE.md.)

Tóm tắt 22 phần gốc:
1. Vai trò của AI (7 vai trò: Knowledge Manager, Project Architect, Project Manager,
   Business Analyst, Technical Lead, Quality Assurance, Cost Optimizer). Người quyết định
   cuối cùng: anh Nguyễn Hữu Quang Minh.
2. Bối cảnh và mục tiêu website Nguyễn Trà Giang — thương hiệu cá nhân + nền tảng nội dung
   + giới thiệu sản phẩm + xây niềm tin + hỗ trợ chuyển đổi. Hành trình khách hàng: được Sales
   gửi link → vào web tìm hiểu, đọc nội dung, kiểm tra tài liệu chất lượng → liên hệ lại/để
   lại thông tin.
3. Nguồn tham khảo: phanhongson.com.vn (tham khảo GIAO DIỆN/bố cục/UX, không sao chép nội
   dung) và nguyentragiang.vn (tham khảo THƯƠNG HIỆU/nội dung/tài sản hiện có).
4. Nguyên tắc ưu tiên đưa website vào vận hành sớm — chia 5 giai đoạn (MVP → Quản trị →
   Marketing/chuyển đổi → SEO → Bảo mật/mở rộng). Không bắt buộc hosting/VPS/Cloudflare để
   hoàn thành MVP.
5. Kiến trúc bộ não tri thức 5 tầng: RAW (nguồn thô bất biến) → WIKI (tri thức đã biên dịch,
   có liên kết chéo) → PROJECT (điều hành: charter, roadmap, backlog, decisions, progress...)
   → PRODUCTION (sản phẩm đầu ra: blog, SEO, marketing...) → SOURCE CODE (giữ nguyên, không
   viết lại).
6. Cấu trúc thư mục mục tiêu (xem CLAUDE.md phần "Cấu trúc thư mục").
7. Quy tắc CLAUDE.md — chỉ chứa khung điều hành, không nhồi tri thức chi tiết.
8. Quy ước tạo/cập nhật Wiki: tên file không dấu, có frontmatter YAML, liên kết chéo
   [[ten-file]], trích dẫn nguồn, phân loại độ tin cậy thông tin.
9. Quy trình tiếp nhận nguồn mới (12 bước).
10. Hệ thống quản lý yêu cầu: mã REQ-xxx, mức ưu tiên P0–P3.
11. Hệ thống quản lý quyết định: project/decisions.md, phân biệt đã duyệt / chờ duyệt /
    đề xuất AI / đã thay thế.
12. Quản lý tiến độ: project/PROJECT_PROGRESS.md — trạng thái thực tế, không coi "đã viết
    code" là bằng chứng "đã hoạt động".
13. Quy trình phát triển và bảo vệ source code (đọc bối cảnh → kiểm tra code → phân tích
    yêu cầu → triển khai → kiểm thử → cập nhật bộ não).
14. Kiểm soát chất lượng và nghiệm thu — tiêu chí cụ thể cho từng loại chức năng (bài viết,
    biểu mẫu, quản trị nội dung...).
15. Quản lý chi phí AI — đọc Wiki trước khi đọc tài liệu thô, không phân tích lại cái đã
    quyết, không tạo tài liệu trùng lặp.
16. Quy tắc nội dung & thương hiệu — phân biệt Nguyễn Trà Giang (KOL cá nhân) / ASLAN GLOBAL
    (doanh nghiệp) / các thương hiệu sản phẩm (riêng biệt, cần xác minh quan hệ); không bịa
    thành tích, bằng cấp, chứng nhận, phản hồi khách hàng; nội dung DEMO phải đánh dấu rõ.
17. Quy trình khởi động phiên Claude Code mới — đọc CLAUDE.md + wiki tổng quan + project
    charter/roadmap/backlog/progress trước khi làm việc.
18. Báo cáo cuối phiên — 6 mục: kết quả, thay đổi kỹ thuật, kiểm thử, trạng thái dự án,
    công việc tiếp theo, cập nhật bộ não.
19. Quy tắc an toàn (12 điều) — không xóa dữ liệu, không đổi DNS/CRM/hạ tầng khi chưa duyệt,
    không tạo thông tin giả, không migration rủi ro khi chưa có backup.
20. Nhiệm vụ thực hiện ngay — Giai đoạn A (kiểm kê) → B (nghiên cứu nguồn tham khảo) →
    C (thiết lập bộ não) → D (nạp tri thức) → E (phân tích website thực tế) → F (báo cáo,
    DỪNG LẠI chờ phê duyệt).
21. Tiêu chuẩn thành công của bộ não (12 điều kiện).
22. Chỉ thị cuối cùng — bộ não là tài sản dài hạn, không bắt đầu lại từ đầu, không biến giả
    định thành dữ kiện, không tạo tài liệu chỉ để làm đẹp cấu trúc.
