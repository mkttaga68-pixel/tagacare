---
nguon: "Tin nhắn trực tiếp của anh Nguyễn Hữu Quang Minh (paste) trong phiên Claude Code"
ngay_tiep_nhan: "2026-11-30"
loai: "yeu-cau-goc"
phien_ban: "1.0"
---

> Tài liệu này là NGUỒN GỐC (raw), bất biến. Toàn bộ nội dung dưới đây được anh Minh
> paste trực tiếp vào chat ngày 2026-11-30 (khác với
> `master-prompt-ntg-project-brain-v2.md` — tài liệu đó nói về việc XÂY BỘ NÃO AI quản lý
> dự án; tài liệu này nói chi tiết về việc XÂY WEBSITE thật, đóng vai một đội ngũ phát
> triển sản phẩm). Không chỉnh sửa nội dung gốc này. Bản tóm tắt/đối chiếu nằm ở
> wiki/log.md (mục ngày 2026-11-30 "Tiếp nhận master prompt xây dựng website").

# MASTER PROMPT – XÂY DỰNG WEBSITE NGUYỄN TRÀ GIANG
## Website thương hiệu cá nhân – Sản phẩm – Minh bạch chất lượng – Kiến thức sức khỏe – Chuyển đổi khách hàng

(Nội dung đầy đủ 25 phần theo bản paste gốc của anh Minh ngày 2026-11-30 — xem lịch sử
chat phiên làm việc để đọc toàn văn nếu cần tham chiếu chi tiết câu chữ.)

Tóm tắt 25 phần gốc:
1. Vai trò: đội ngũ phát triển sản phẩm (Solution Architect, Senior Full-stack Dev, UI/UX,
   Backend, Frontend, Database Engineer, SEO Technical Specialist, Security Engineer, QA).
2. Mục tiêu kinh doanh: hỗ trợ Sales tăng chuyển đổi — khách được gửi link qua
   Messenger/Zalo, vào web tìm hiểu để tin tưởng rồi tự liên hệ. Định vị: Nguyễn Trà Giang
   là thương hiệu trung tâm (không phải công ty/thương hiệu sản phẩm).
3. Nguyên tắc triển khai bắt buộc: ưu tiên có website dùng được sớm, chia giai đoạn nghiệm
   thu độc lập; hosting/VPS/Cloudflare để cuối cùng; tối ưu token/chi phí AI (15 điều); duy
   trì 1 file PROJECT_PROGRESS.md duy nhất.
4. Thiết kế/UX: tham khảo phanhongson.com.vn (giao diện) và nguyentragiang.vn (thương
   hiệu/nội dung) — không sao chép. Phong cách cao cấp, màu #174C37/#7BA68B/trắng,
   mobile-first, ảnh thật không dùng AI giả mạo sự kiện/thành tích.
5. Cấu trúc website: 12 trang chính (chủ, giới thiệu, sản phẩm, chi tiết sản phẩm, chất
   lượng, câu chuyện khách hàng, blog, báo chí, video, FAQ, liên hệ, chính sách) + các
   trang hỗ trợ bán hàng (giải đáp trước khi mua, kiểm chứng chất lượng, tư vấn theo nhu
   cầu...). Dữ liệu demo cho phép ở MVP nhưng phải đánh dấu rõ.
6. Trang chủ: 13 khu vực đề xuất (header, hero, giới thiệu, sản phẩm nổi bật, khác biệt,
   minh bạch chất lượng, câu chuyện khách hàng, kiến thức sức khỏe, video, báo chí, FAQ,
   nhận tư vấn, footer).
7. Hệ thống sản phẩm động: CMS quản lý nhóm sản phẩm/sản phẩm/ảnh/tài liệu/SEO riêng; trang
   chi tiết sản phẩm đầy đủ trường (thành phần, nguồn gốc, công dụng được phép công bố, tài
   liệu công bố, CTA Zalo/Messenger/Hotline/tư vấn). Không tự tạo số công bố/chứng
   nhận/thành phần/công dụng/cam kết hiệu quả — chưa có thì dùng demo đánh dấu rõ.
8. Hệ thống minh bạch chất lượng: giấy công bố, chứng nhận, kết quả kiểm nghiệm, ảnh nhà
   máy/dây chuyền, nguồn gốc nguyên liệu... mỗi tài liệu có metadata riêng, không dùng tài
   liệu sản phẩm A cho sản phẩm B, không bịa giấy tờ.
9. Thương hiệu cá nhân Nguyễn Trà Giang: trang "là ai" — không tự khẳng định bằng
   cấp/thành tích/giải thưởng/chứng nhận chưa xác minh; mọi thông tin quan trọng cần trạng
   thái kiểm duyệt trước khi xuất bản.
10. Câu chuyện khách hàng: 4 loại nội dung (văn bản, video, ảnh+câu chuyện, ảnh chụp
    phản hồi Zalo/Messenger) với quy trình xác minh/phê duyệt/hiển thị; chỉ đăng nội dung
    có thật, có sự đồng ý của khách hàng.
11. Blog/kiến thức sức khỏe: 2 danh mục ban đầu (thành phần/sản phẩm; hành trình thực tế);
    có tác giả, người rà soát, nguồn tham khảo, disclaimer không thay thế chẩn đoán y khoa.
12. Hệ thống chuyển đổi: Zalo/Messenger/Hotline/form nhận tư vấn; lưu lead có ghi nhận
    thời gian/trang nguồn/sản phẩm quan tâm/trạng thái xử lý; chưa kết nối CRM hiện tại
    nhưng kiến trúc phải sẵn sàng tích hợp sau (API/webhook/event tracking).
13. Sales Share Center: trang chia sẻ riêng theo sản phẩm/nhu cầu, link có mã theo dõi,
    thống kê lượt mở/xem/CTA/form, PDF giới thiệu sản phẩm — không thu thập dữ liệu định
    danh cá nhân khách hàng khi không có cơ sở phù hợp.
14. CMS: trải nghiệm như WordPress, tiếng Việt toàn bộ, Block Editor (Gutenberg-like) +
    Page Builder kéo-thả tách biệt, 15 module quản trị (dashboard, bài viết, trang, sản
    phẩm, media, câu chuyện khách hàng, menu, header/footer, banner, form/lead, SEO, người
    dùng/phân quyền, backup, audit log).
15. Phân quyền: 6 vai trò (Super Admin, Admin, Editor, Author/Content, Sales/Customer Care,
    SEO Manager) — chỉ Admin/Editor xuất bản; phải kiểm tra quyền ở Backend, không chỉ ẩn
    nút UI.
16. SEO toàn diện (giống WordPress + Rank Math): title/meta/slug/alt/canonical/sitemap/
    robots/OG/schema (Person, Organization, Product, Article, FAQPage)/redirect/404/internal
    link; GA4 + Search Console; nội dung sức khỏe cần tác giả/người rà soát/nguồn/disclaimer.
17. Tracking: GA4, Search Console, GTM, Meta Pixel, Conversions API, Clarity, dashboard
    riêng; các event chuẩn (PageView, ViewProduct, ViewQualityDoc, ClickZalo/Messenger/
    Hotline, SubmitLeadForm, ClickShareLink...); tránh trùng Pixel/CAPI; không gửi dữ liệu
    sức khỏe nhạy cảm cho nền tảng quảng cáo.
18. Tìm kiếm toàn site: bài viết/sản phẩm/video/FAQ/tài liệu, có dấu & không dấu, gợi ý khi
    nhập, chịu lỗi gõ sai, thống kê từ khóa tìm nhiều/không có kết quả trong CMS.
19. Hiệu suất: mục tiêu LCP≤2.5s, INP≤200ms, CLS≤0.1; minify, code splitting, ảnh
    responsive/WebP/AVIF, lazy load, cache, CDN, giảm script bên thứ ba, theo dõi Core Web
    Vitals định kỳ.
20. Bảo mật & backup: hash mật khẩu, 2FA bắt buộc cho Super Admin/Admin, chống brute force,
    audit log, phân quyền tối thiểu; backup nhiều phiên bản (DB/ảnh/video/PDF), phải kiểm
    tra Restore thực tế không chỉ tạo file backup.
21. Hạ tầng (định hướng sau, KHÔNG phải ưu tiên hiện tại): VPS riêng, Cloudflare DNS/CDN/
    SSL/WAF, DB không công khai trực tiếp, media dùng Object Storage.
22. Ngôn ngữ: chỉ tiếng Việt ở giai đoạn đầu (frontend + CMS), không cần đa ngôn ngữ.
23. Lộ trình đề xuất 5 giai đoạn: (1) Website hoạt động sớm — MVP đầy đủ trang + form + nút
    liên hệ + dữ liệu demo, không chờ CMS nâng cao; (2) CMS & quản trị nội dung; (3) Tối ưu
    chuyển đổi & Sales Share Center; (4) SEO, Tracking, hiệu suất; (5) Bảo mật nâng cao,
    backup, chuẩn bị hạ tầng. Hosting/VPS/Cloudflare chỉ khi được yêu cầu/đủ thông tin.
24. Tiêu chí nghiệm thu: không coi 1 module hoàn thành chỉ vì có giao diện — phải kiểm tra
    đủ 10 điều (hiển thị đúng, lưu/đọc/sửa/xóa được, phân quyền đúng, không lỗi nghiêm
    trọng, responsive, không ảnh hưởng chức năng cũ, có kết quả kiểm thử) qua đủ các luồng
    người dùng (khách, Sales, Admin, Editor, Author).
25. Quy trình làm việc ngay: Bước 1 Audit (không sửa code) → Bước 2 Báo cáo audit → Bước 3
    Đề xuất kế hoạch (bảng giai đoạn/mục tiêu/chức năng/kết quả/ưu tiên) → Bước 4 Triển khai
    GĐ1 sau khi trình bày kế hoạch (không chỉ dừng ở kế hoạch) → Bước 5 Báo cáo sau mỗi giai
    đoạn, không tự chuyển giai đoạn khi chưa báo cáo.

15 điều tuyệt đối không được làm (Phần 25): không giao diện tĩnh rồi báo hoàn thành; không
nút bấm không chức năng; không để trang quan trọng trống; không dùng dữ liệu giả như dữ
liệu thật; không bịa giấy chứng nhận/thông tin sản phẩm; không sao chép website tham khảo;
không tự đổi công nghệ khi chưa phân tích lý do; không viết lại module đang hoạt động tốt;
không ảnh hưởng chức năng đã hoàn thành; không tự kết nối CRM hiện tại; không triển khai
hosting/VPS khi chưa được yêu cầu; không lãng phí token đọc lại/giải thích lại/tài liệu
trùng lặp; không bỏ qua kiểm thử; không báo hoàn thành khi chưa có bằng chứng kiểm thử;
không chuyển giai đoạn khi chưa báo cáo giai đoạn hiện tại.
