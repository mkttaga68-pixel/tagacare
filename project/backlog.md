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
- Ưu tiên: P0. Trạng thái: **đã lập trình lại với nội dung NGUYÊN VĂN đầy đủ + hình ảnh thật**
  (2026-11-30) — anh Minh yêu cầu rõ: bắt buộc lấy hết nội dung bài "NGUYỄN TRÀ GIANG LÀ AI?"
  trên nguyentragiang.vn, giữ nguyên, không tự ý bổ sung hoặc cắt bớt (thay cho bản diễn đạt
  lại trước đó). Đã thay toàn bộ nội dung trang bằng nguyên văn đầy đủ bài viết gốc (tiêu đề,
  tác giả, ngày đăng, toàn bộ các đoạn + heading phụ, giữ đúng thứ tự), bỏ phần tự tóm tắt
  "Hành trình đã làm" do AI tự thêm trước đó. Dùng 2 ảnh thật của Nguyễn Trà Giang (chân dung
  áo trắng + ảnh đời thường quán cà phê) đã tải về `site/assets/img/gioi-thieu/`, đặt xen vào
  đúng vị trí tương ứng như bài gốc. Đã kiểm thử hiển thị qua browser, không lỗi console.

## REQ-003 — Danh mục & chi tiết bài viết (Blog/Cẩm nang)
- Mô tả: hệ thống danh mục bài viết **xoay quanh sản phẩm** (thành phần, công dụng, cách
  dùng, hỏi đáp sản phẩm) — theo DEC-007 (2026-11-30), KHÔNG dùng cấu trúc "Cẩm nang 10
  chuyên đề bệnh" kế thừa từ site cũ ([[nguyen-tra-giang-vn]] mục 2) nữa. Danh mục hiện tại:
  Chất xơ, Trà detox, Nội tiết nữ, Combo sản phẩm, Dinh dưỡng & sức khỏe khác, Hỏi đáp sản
  phẩm.
- Ưu tiên: P0. Trạng thái: **đã lập trình** (`site/blog/index.html` + 1 bài demo chi tiết),
  đã cập nhật lại theo DEC-007. Đã kiểm thử hiển thị qua local server. Chưa nghiệm thu (còn
  demo, chưa có bài thật).

## REQ-004 — Trang sản phẩm
- Mô tả: danh sách + chi tiết sản phẩm, kèm thông tin chất lượng/giấy tờ (tham khảo cách
  trình bày số XNQC của [[phanhongson-com-vn]]).
- Ưu tiên: P0. Trạng thái: **đã lập trình** (`site/san-pham.html`, danh sách dạng card demo).
  Phụ thuộc: cần anh Minh cung cấp dữ liệu sản phẩm thật (xem Rủi ro R-003 trong
  `risk-register.md`) — chưa có trang chi tiết từng sản phẩm riêng, sẽ bổ sung khi có dữ liệu.

## REQ-005 — Trang quà tặng / lead magnet
- Mô tả: trang tặng quà (site cũ có ebook phòng chống ung thư — xem [[nguyen-tra-giang-vn]]
  mục 1) để đổi lấy thông tin khách hàng.
- Ưu tiên: P1. Trạng thái: **tạm ẩn khỏi menu** (2026-11-30, theo yêu cầu anh Minh) — gỡ link
  "Quà tặng" khỏi menu/footer tất cả các trang. File `site/qua-tang.html` vẫn còn trên đĩa
  (không xóa) nhưng không còn truy cập được từ điều hướng chính. Chờ anh Minh quyết định: bỏ
  hẳn tính năng này hay chỉ tạm ẩn để làm lại sau.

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

## REQ-011 — Trang Câu chuyện khách hàng
- Mô tả: trang riêng tổng hợp phản hồi/câu chuyện khách hàng đã dùng sản phẩm, có trong cấu
  trúc 12 trang chính (CLAUDE.md mục 4 / Phần 9 master prompt) nhưng chưa từng được tạo REQ
  ở backlog gốc — bổ sung theo yêu cầu anh Minh ngày 2026-11-30 ("bổ sung phần câu chuyện của
  khách hàng vào web sao cho logic - hợp lý").
- Mục tiêu: tăng niềm tin bằng phản hồi thật (có xác minh/đồng ý), hỗ trợ hành trình khách
  hàng trước khi liên hệ Sales.
- Ưu tiên: P0 (homepage GĐ1 trong CLAUDE.md đã liệt kê khối này ở mục 7 "Câu chuyện khách
  hàng"). Phạm vi: trang `site/cau-chuyen-khach-hang.html` (video thật, nhóm theo 4 chủ đề:
  Giảm cân & giảm mỡ toàn thân · Gan nhiễm mỡ & mỡ máu · Nội tiết & kinh nguyệt · Tuổi teen,
  bố cục tham khảo phanhongson.com.vn/phan-hoi-khach-hang) + khối rút gọn trên trang chủ +
  link menu (đặt sau "Thông tin chất lượng").
- Phụ thuộc: REQ-001 (trang chủ), REQ-007 (chất lượng, cùng nhóm xây niềm tin).
- Trạng thái: **đã lập trình với nội dung THẬT, ĐẦY ĐỦ** (2026-11-30) — anh Minh cung cấp
  nguồn `nguyentragiang.vn/feedback` (trỏ tới playlist YouTube công khai "Feedback Khách Hàng
  Giảm Cân", kênh chính thức Nguyễn Trà Giang — Sống Khỏe Mỗi Khoảnh Khắc, 48 video/1 video
  hiện không xem được). Đã duyệt toàn bộ playlist qua browser, lấy đủ 47/47 video ID + tiêu đề
  thật (không bịa ID nào), nhúng thumbnail thật + link xem trực tiếp cho TẤT CẢ 47 video, nhóm
  theo 4 chủ đề: Giảm cân & giảm mỡ toàn thân (41), Gan nhiễm mỡ & mỡ máu (3), Nội tiết & kinh
  nguyệt (2), Tuổi teen (1). Đã kiểm thử: 47/47 ảnh thumbnail load thành công (kiểm tra qua
  JS), không lỗi console.
  Theo góp ý anh Minh (2026-11-30): bỏ số đếm cố định ("47 video"...) vì sẽ nạp thêm video sau
  này; đổi cơ chế bấm video từ "mở tab YouTube" sang phát ngay tại trang (lazy-embed iframe
  `youtube-nocookie.com` khi bấm vào thumbnail, qua `assets/js/main.js` + `.video-embed` CSS).
  Viết lại hook cho 9 tiêu đề video thiếu tên/bối cảnh (dạng "Feedback giảm Xkg" trần trụi) —
  chỉ dùng dữ kiện thật có sẵn trong tiêu đề gốc, không bịa tên khách hàng khi nguồn không nêu.
  Đã kiểm thử: bấm thumbnail phát được ngay, không rời trang. Chưa nghiệm thu chính thức.
- Tiêu chí nghiệm thu: anh Minh xác nhận cách nhóm chủ đề và các video được chọn làm đại diện
  là phù hợp.
- Nguồn: CLAUDE.md mục 4, Phần 9 master prompt gốc; yêu cầu trực tiếp 2026-11-30; dữ liệu thật
  từ nguyentragiang.vn/feedback (playlist YouTube công khai).

---
**Công cụ tương tác (BMI, sàng lọc đái tháo đường, đánh giá nguy cơ tim mạch) và hệ thống
tài khoản người dùng** thấy trên site cũ ([[nguyen-tra-giang-vn]] mục 2): theo DEC-005 (đã
phê duyệt 2026-11-30), **không đưa vào website mới** ở bất kỳ giai đoạn nào.
