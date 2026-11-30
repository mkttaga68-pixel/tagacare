# Backlog — Yêu cầu (REQ)

Mỗi yêu cầu: mã, tên, mô tả, mục tiêu, lý do, ưu tiên (P0 bắt buộc vận hành / P1 quan trọng
sớm / P2 có giá trị làm sau / P3 mở rộng), phạm vi, phụ thuộc, trạng thái, tiêu chí nghiệm
thu, nguồn. Trạng thái: chưa bắt đầu / đang thực hiện / đã lập trình / đã kiểm thử / đã
nghiệm thu / đang có lỗi / tạm hoãn.

Danh sách dưới đây được suy ra từ Phần 4 (Giai đoạn 1 – MVP) của master prompt — đây là
**backlog khởi điểm do AI đề xuất dựa trên yêu cầu MVP**, chưa phải yêu cầu anh Minh tự liệt
kê trực tiếp từng mục; cần anh Minh xác nhận/điều chỉnh (xem `decisions.md`).

## REQ-001 — Trang chủ
- Mô tả: trang chủ MVP theo bố cục xen "bán hàng – niềm tin – nội dung – CTA" (tham khảo
  [[phanhongson-com-vn]]), nội dung/thương hiệu lấy từ [[nguyen-tra-giang-vn]].
- Ưu tiên: P0. Trạng thái: **đã lập trình** (`site/index.html`), đã kiểm thử desktop+mobile
  trong trình duyệt (xem `test-plan.md`). Chưa nghiệm thu chính thức (chờ anh Minh duyệt nội
  dung + dữ liệu thật thay demo).

## REQ-002 — Trang giới thiệu Nguyễn Trà Giang
- Mô tả: trang "Nguyễn Trà Giang là ai" — nội dung lấy từ trang thật trên nguyentragiang.vn,
  diễn đạt lại (xem [[nguyen-tra-giang-vn]] mục 0).
- Ưu tiên: P0. Trạng thái: **đã nghiệm thu** (`site/gioi-thieu.html`) — nội dung thật lấy từ
  nguyentragiang.vn theo xác nhận của anh Minh ngày 2026-11-30, đã kiểm thử hiển thị qua local
  server, và anh Minh đã đọc lại bản diễn đạt mới, xác nhận "ổn, giữ nguyên" (2026-11-30).

## REQ-003 — Danh mục & chi tiết bài viết (Blog/Cẩm nang)
- Mô tả: hệ thống danh mục bài viết theo chủ đề sức khỏe (kế thừa cấu trúc Cẩm nang 10 chuyên
  đề của site cũ — [[nguyen-tra-giang-vn]] mục 2), có thể dùng bài demo cho MVP.
- Ưu tiên: P0. Trạng thái: **đã lập trình** (`site/blog/index.html` + 1 bài demo chi tiết).
  Đã kiểm thử hiển thị. Chưa nghiệm thu (còn demo, chưa có bài thật).

## REQ-004 — Trang sản phẩm
- Mô tả: danh sách + chi tiết sản phẩm, kèm thông tin chất lượng/giấy tờ (tham khảo cách
  trình bày số XNQC của [[phanhongson-com-vn]]).
- Ưu tiên: P0. Trạng thái: **đã lập trình** (`site/san-pham.html`, danh sách dạng card demo).
  Phụ thuộc: cần anh Minh cung cấp dữ liệu sản phẩm thật (xem Rủi ro R-003 trong
  `risk-register.md`) — chưa có trang chi tiết từng sản phẩm riêng, sẽ bổ sung khi có dữ liệu.

## REQ-005 — Trang quà tặng / lead magnet
- Mô tả: trang tặng quà (site cũ có ebook phòng chống ung thư — xem [[nguyen-tra-giang-vn]]
  mục 1) để đổi lấy thông tin khách hàng.
- Ưu tiên: P1. Trạng thái: **đã lập trình** (`site/qua-tang.html`), form demo dùng chung cơ
  chế với REQ-006. Chưa nghiệm thu (chưa nối gửi ebook thật).

## REQ-006 — Biểu mẫu thu thập thông tin (lead form)
- Mô tả: form liên hệ/tư vấn, tham khảo cấu trúc trường của [[phanhongson-com-vn]] (họ tên,
  SĐT, vấn đề quan tâm, câu hỏi thêm, chống spam).
- Ưu tiên: P0. Trạng thái: **đã lập trình, đã kiểm thử** validate lỗi + validate thành công
  (xem `test-plan.md`) — nhưng **chưa có backend lưu dữ liệu thật** (chỉ hiển thị thông báo
  demo ở client). Chưa nghiệm thu đầy đủ theo `acceptance-criteria.md` (thiếu "dữ liệu được
  lưu thực tế").

## REQ-007 — Trang thông tin chất lượng sản phẩm
- Mô tả: trang/khối hiển thị giấy công bố, giấy xác nhận quảng cáo, tem nhãn — tăng minh bạch,
  đi kèm disclaimer pháp lý bắt buộc (TPCN không phải thuốc...).
- Ưu tiên: P0. Trạng thái: **đã lập trình** (`site/chat-luong.html`, khung nội dung + FAQ),
  chưa gắn ảnh/file giấy tờ thật. Chưa nghiệm thu.

## REQ-008 — Trang liên hệ + nút Zalo/Messenger/Hotline
- Mô tả: trang liên hệ + các nút liên hệ nhanh cố định, dùng số điện thoại/kênh thật của
  Nguyễn Trà Giang (xem [[nguyen-tra-giang-vn]] mục 1) — không dùng số của phanhongson.com.vn.
- Ưu tiên: P0. Trạng thái: **đã lập trình** (`site/lien-he.html` + sticky CTA mọi trang), dùng
  đúng hotline/Zalo/Messenger/YouTube thật đã xác minh từ [[nguyen-tra-giang-vn]]. Đã kiểm thử
  hiển thị, chưa nghiệm thu form (xem REQ-006).

## REQ-009 — Trang chính sách (bảo mật, đổi trả, giao hàng, thanh toán, bảo hành, điều khoản)
- Mô tả: migrate/viết lại 6 trang chính sách đã có sẵn trên site cũ — yêu cầu pháp lý tối
  thiểu, chi phí thấp để hoàn thành.
- Ưu tiên: P0. Trạng thái: **đã lập trình** (`site/chinh-sach/*.html`, 6 trang, nội dung khung
  demo đánh dấu "cần rà soát pháp lý"). Chưa nghiệm thu — cần luật sư/anh Minh duyệt nội dung.

## REQ-010 — Giao diện responsive / mobile-first
- Mô tả: toàn bộ MVP phải chạy tốt trên điện thoại (ưu tiên vì khách hàng được Sales gửi link
  qua Messenger/Zalo, phần lớn mở trên di động).
- Ưu tiên: P0. Trạng thái: **đã lập trình, đã kiểm thử thực tế** ở 375px (mobile) và desktop
  qua browser — menu hamburger, sticky CTA, form đều hoạt động đúng. **Đã nghiệm thu** theo
  tiêu chí responsive trong `acceptance-criteria.md` (riêng tiêu chí này, không phải toàn bộ
  trang).

---
**Công cụ tương tác (BMI, sàng lọc đái tháo đường, đánh giá nguy cơ tim mạch) và hệ thống
tài khoản người dùng** thấy trên site cũ ([[nguyen-tra-giang-vn]] mục 2): theo DEC-005 (đã
phê duyệt 2026-11-30), **không đưa vào website mới** ở bất kỳ giai đoạn nào.
