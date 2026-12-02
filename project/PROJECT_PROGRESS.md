# PROJECT_PROGRESS — Trạng thái dự án thực tế

**Cập nhật gần nhất:** 2026-11-30 (sau khi anh Minh duyệt "Bắt đầu MVP")

## Giai đoạn hiện tại
**Giai đoạn 1 (MVP) — đang lập trình, bản khung đầu tiên đã xong và đã kiểm thử trong trình
duyệt (desktop + mobile).** Chưa nghiệm thu chính thức (còn nội dung DEMO, chưa có backend
lưu lead, chưa có dữ liệu sản phẩm/tiểu sử thật).

## Mục tiêu giai đoạn hiện tại
Có website MVP chạy được, đúng bố cục ưu tiên niềm tin + chuyển đổi, responsive, để anh Minh
xem trực quan và góp ý trước khi nạp nội dung thật.

## Hiện trạng kỹ thuật
- Repo git đã khởi tạo tại thư mục làm việc (trước đó "không phải git repository").
- Source code MVP tại `site/` — xem cấu trúc & stack trong `architecture.md` (DEC-004:
  HTML/CSS/JS tĩnh, không backend, không build step).
- Đã kiểm thử thực tế qua local static server (python http.server) + trình duyệt: xem
  `test-plan.md` mục "Kết quả kiểm thử thực tế".
- **Giới hạn quan trọng**: mở file `site/index.html` trực tiếp qua `file://` trong trình
  duyệt của phiên này chỉ hiện một ảnh chụp tĩnh không có CSS/JS — phải phục vụ qua HTTP
  (local server, hoặc hosting thật sau này) để xem đúng. Đây là giới hạn của môi trường xem
  trước trong phiên, không phải lỗi của website.

## Công việc đã hoàn thành (phiên 2026-11-30, tiếp sau khi duyệt MVP)
- Ghi quyết định DEC-004 (chọn stack tĩnh) vào `decisions.md`, cập nhật DEC-003 → đã phê duyệt.
- Khởi tạo git, commit bộ não tri thức.
- Dựng 16 trang HTML cho REQ-001 → REQ-010 (xem trạng thái từng REQ trong `backlog.md`):
  trang chủ, giới thiệu, sản phẩm, blog (danh mục + 1 bài demo), thông tin chất lượng, liên hệ,
  quà tặng, 6 trang chính sách.
- CSS mobile-first (`assets/css/style.css`) + JS thuần (`assets/js/main.js`: menu mobile,
  validate + demo-submit lead form).
- Kiểm thử thực tế desktop + mobile 375px qua browser, xác nhận form validate đúng cả 2 nhánh
  lỗi/thành công.

## Công việc đang làm
Không có việc đang dang dở — đang dừng để anh Minh xem bản MVP và góp ý.

## Công việc chưa làm
- Trang chi tiết từng sản phẩm riêng (hiện mới có danh sách).
- Backend thật cho lead form (hiện chỉ demo phía client).
- Thay toàn bộ nội dung DEMO bằng dữ liệu/thành tích/sản phẩm thật.
- Giai đoạn 2–5 (quản trị nội dung không cần code, marketing/chuyển đổi, SEO, bảo mật/mở rộng).

## Công việc bị chặn
- Nghiệm thu chính thức REQ-001→010 bị chặn bởi: thiếu dữ liệu sản phẩm thật (R-003), chưa
  xác nhận tiểu sử (R-002), chưa xác minh quan hệ thương hiệu (R-004, DEC-006).
- Lưu lead thật bị chặn bởi: chưa chọn giải pháp backend/CMS cho Giai đoạn 2.

## Lỗi đang tồn tại
Không ghi nhận lỗi chức năng nào sau kiểm thử ban đầu (xem `test-plan.md`). Chưa chạy kiểm
tra link toàn diện tự động.

## Quyết định đang chờ anh Minh
DEC-005 (giữ công cụ tương tác/tài khoản người dùng từ site cũ không), DEC-006 (xác minh quan
hệ thương hiệu Nguyễn Trà Giang/ASLAN GLOBAL/TAGA). Xem `decisions.md`.

## Cập nhật 2026-11-30 (phiên tiếp — xem MVP qua server + nạp dữ liệu thật)
- Đã bật local static server (`site/`, cổng 8088, cấu hình tại `.claude/launch.json`) và xem
  thử MVP trong browser pane: trang chủ desktop + mobile 375px hiển thị đúng, CTA sticky hoạt
  động.
- DEC-005 (đã phê duyệt): KHÔNG đưa công cụ BMI/sàng lọc bệnh + tài khoản người dùng vào
  website mới.
- DEC-006 (đã phê duyệt): Nguyễn Trà Giang KHÔNG liên quan ASLAN GLOBAL/TAGA — không nhắc các
  tên này trên site mới; cần hỏi anh Minh tên pháp nhân/đơn vị chịu trách nhiệm thật khi viết
  trang chính sách/liên hệ.
- REQ-002 (trang giới thiệu): cập nhật nội dung thật, lấy từ trang
  nguyentragiang.vn/nguyen-tra-giang-la-ai/ (diễn đạt lại), theo xác nhận trực tiếp của anh
  Minh. Phát hiện bản tóm tắt cũ sai một chi tiết bằng cấp ("Dược sĩ" → thực tế là "trung cấp
  Dược" + đang học năm 2 YHCT) — đã sửa trong wiki và trong `site/gioi-thieu.html`.

- Anh Minh xác nhận "ổn, giữ nguyên" nội dung trang giới thiệu mới (2026-11-30) → REQ-002
  chuyển trạng thái **đã nghiệm thu**.

## Cập nhật 2026-11-30 (phiên tiếp — gỡ Quà tặng, blog theo sản phẩm, đổi màu, thêm REQ-011)
- DEC-007: gỡ "Quà tặng" khỏi menu/footer (file giữ nguyên); chuyển toàn bộ danh mục/demo blog
  + chip trang chủ + lựa chọn form từ chủ đề sức khỏe chung sang xoay quanh sản phẩm.
- DEC-008: đổi màu chủ đạo từ cam đất (placeholder) sang xanh lá đậm `#174C37`/`#7BA68B` —
  xác minh khớp màu thật trên nguyentragiang.vn (`#00652E`). Đồng bộ toàn bộ CSS, đã rà soát
  thẩm mỹ qua browser (desktop + mobile, nhiều trang).
- REQ-011 (mới): trang `site/cau-chuyen-khach-hang.html` — phát hiện đây là trang đã yêu cầu
  trong CLAUDE.md nhưng chưa từng được tạo REQ/triển khai ở backlog gốc. Đã lập trình bản
  demo (3 câu chuyện, khung video, disclaimer) + khối rút gọn trên trang chủ + link menu toàn
  site. Đã kiểm thử hiển thị, chưa nghiệm thu (chờ câu chuyện thật có đồng ý khách hàng).

## Công việc ưu tiên tiếp theo (tối đa 5)
1. Cung cấp dữ liệu sản phẩm thật (tên, giá, công dụng, giấy công bố) để thay demo (REQ-004).
2. Cung cấp tên pháp nhân/đơn vị chịu trách nhiệm thật (thay cho ASLAN GLOBAL/TAGA theo
   DEC-006) cho trang chính sách/liên hệ (REQ-008, REQ-009).
3. Câu chuyện khách hàng thật, kèm sự đồng ý rõ ràng (REQ-011) + tài liệu chất lượng (ảnh giấy
   tờ/PDF) cho REQ-007.
4. Quyết định REQ-005 (Quà tặng): bỏ hẳn hay làm lại sau.
5. Khi có đủ dữ liệu: viết nội dung blog thật, rồi lên kế hoạch backend lưu lead (chuyển sang
   Giai đoạn 2).

## Cập nhật 2026-12-01 — Bài blog "An toàn / tác dụng phụ" từ câu hỏi khách hàng
- Anh Minh đưa sheet "Các câu hỏi của khách hàng" (~480 câu, 05/09–30/11) vào `raw/`; AI phân nhóm và đề xuất danh sách bài blog theo mức độ lặp lại.
- Viết bài đầu tiên: `site/blog/san-pham-co-an-toan-co-tac-dung-phu-khong.html`, bám lời thoại video quảng cáo (phiên âm bằng Whisper từ 7/10 video: 1, 2, 6, 7, 9, QC 2 Final, QC 3 Final) + 3 file thông tin sản phẩm. Đã thêm vào `blog/index.html` và chỉ mục tìm kiếm `main.js`. Đã xem trên browser, không lỗi console.
- Chưa nghiệm thu. Cần anh Minh duyệt các điểm: (1) nhận định phan tả diệp "kích thích nhu động ruột nên đi vệ sinh nhiều hơn là dự kiến"; (2) hai cách pha trà khác nhau (nhãn: hãm 15–20 phút; video: nấu 1–2 phút rồi ngâm ~20 phút); (3) các lời khuyên "hỏi bác sĩ" cho nhóm bệnh lý.
- Cố ý KHÔNG đưa vào bài các tuyên bố trong video như "thải cặn bã đen hôi", "độc tố thấm ngược", "nguy cơ đột quỵ" vì không có tài liệu chứng minh.
- (2026-12-01, cập nhật) Anh Minh gửi bản nội dung thay thế → bài `san-pham-co-an-toan-co-tac-dung-phu-khong.html` đã thay bằng bản anh cung cấp ("Sợ nhất là mua phải thuốc giảm cân trôi nổi…") + 2 ảnh minh họa (`an-toan-uong-nuoc-xanh.jpg`, `an-toan-pha-goi-chat-xo.jpg`); ảnh bài này cũng dùng làm thumbnail ở blog. Bản tự soạn trước đó (nhận định phan tả diệp, 2 cách pha trà) không còn dùng. Chưa nghiệm thu.

## Cập nhật 2026-12-01 — Trang chủ 4 bài/dòng + bài hướng dẫn dùng combo
- Trang chủ, khối "Kiến thức hữu ích": lưới 4 cột/dòng, tối đa 2 dòng (8 bài); hiện có 5 bài.
- Bài mới `site/blog/huong-dan-su-dung-combo-tra-giang.html`, dựa trên phụ đề video YouTube ODadbVvEkO4 (anh Minh gửi link). Đã thêm vào blog, trang chủ, tìm kiếm. Chưa nghiệm thu.
- Điểm cần anh Minh xác nhận: (1) video hướng dẫn pha JUMSTART với 150 ml nước, còn trang sản phẩm ghi "mở ra là uống"; (2) "2 gói JUMSTART khi ăn tiệc" lấy theo lời Giang trong video; (3) gói muối thải độc (muối đắng) không có tài liệu/số tự công bố trong raw → bài chỉ nhắc nhắn Zalo, không đưa liều pha; (4) số bữa dùng JUMSTART mỗi ngày video không nói rõ.
- Không đưa vào bài: "hủy mỡ", "cản hấp thụ chất béo", "giảm bền vững không tăng lại", mô tả mùi/chất nhầy khi đi vệ sinh.
- (2026-12-01, cập nhật) Bài hướng dẫn combo đã thay bằng bản anh Minh cung cấp ("Hướng dẫn sử dụng chi tiết bộ 3 thải độc & hỗ trợ vóc dáng cùng Trà Giang") và đã commit. Bản này gọi sản phẩm là "Body Jumpstart", pha 150 ml (khác trang sản phẩm "mở ra là uống") và có câu "hỗ trợ hạn chế hấp thu chất béo" của anh; chưa có tài liệu xác nhận. Website chạy local, repo chưa có remote nên chưa triển khai lên hosting.
- (2026-12-01) Anh Minh quyết định: GIỮ câu "hỗ trợ hạn chế hấp thu chất béo và tinh bột" trong bài hướng dẫn combo; ghi tên sản phẩm là "JUMSTART" (không dùng "Body Jumpstart").

## Cập nhật 2026-12-01 — Giấy tờ G-Fiber Complex lên trang sản phẩm
- Anh Minh đưa 7 ảnh giấy tờ G-Fiber vào `raw/giấy tờ fiber/` (bản tự công bố 2 trang, nhãn dự kiến 2 trang, bản tiêu chuẩn, kiểm nghiệm AVATEK 2 trang). Đã nén và đưa lên `site/san-pham/g-fiber-complex.html`: ô "Giấy tờ công bố" (cột trái, bấm mở hộp xem ảnh có nút trước/sau) + mục mới "Giấy tờ công bố và kiểm nghiệm" (lưới 7 ảnh, bấm để phóng to). Ảnh gốc có sẵn dấu chìm "Không có tác dụng trong mua bán 0938.543.222".
- **CHƯA KHỚP, cần anh Minh xác nhận trước khi công khai:** giấy tờ ghi đơn vị chịu trách nhiệm là CÔNG TY TNHH SẢN XUẤT QUỐC TẾ G-HEALTHY CARE, số tự công bố 19/G-HEALTHY CARE/2025 (ngày 20/06/2025); trong khi website và nhãn hộp đang ghi CÔNG TY TNHH NATURAL FARM ORGANIC, số 12/NATURAL FARM ORGANIC/2026. Thành phần trên giấy (dextrose, maltodextrin, tảo xoắn, chùm ngây, cải xoăn, yến mạch, cần tây, rau má, diếp cá…) KHÔNG có Inulin và vỏ hạt mã đề như nhãn hộp/trang sản phẩm. Giấy tờ ghi đối tượng trên 12 tuổi, dùng 1–2 gói/ngày (bài blog đang ghi 1 gói/ngày).
- (2026-12-01) Anh Minh yêu cầu giấy tờ G-Fiber chỉ để xem: không bấm phóng to, không tải về. Đã bỏ hộp xem ảnh, đổi sang ảnh nền không bấm được + chặn chuột phải/kéo thả/chọn. Lưu ý kỹ thuật: web tĩnh không thể ngăn tuyệt đối việc chụp màn hình hoặc lấy ảnh qua công cụ lập trình của trình duyệt; ảnh đã có dấu chìm.
- (2026-12-01) DEC-009: gỡ toàn bộ xuất xứ / nguồn gốc / đơn vị chịu trách nhiệm / số tự công bố khỏi website (23 file HTML). Bảng "Số tự công bố" ở trang Thông tin chất lượng chuyển thành danh sách sản phẩm; ô "Số tự công bố" ở trang sản phẩm đổi thành "Thông tin sản phẩm". Đã kiểm tra văn bản hiển thị của 11 trang chính: không còn sót.
- (2026-12-01) Thêm sản phẩm thứ 4 "Combo 3 sản phẩm" (ảnh banner anh Minh gửi): thẻ ở trang chủ (đủ 1 hàng 4 sản phẩm) và trang Sản phẩm, trang chi tiết `site/san-pham/combo-3-san-pham.html` (gồm 3 sản phẩm, lịch dùng trong ngày, FAQ; giá "Liên hệ tư vấn"; không có xuất xứ/số công bố theo DEC-009), có trong tìm kiếm. Chưa nghiệm thu. Ảnh banner có câu "Thải độc thanh lọc cơ thể", "Không chất bảo quản" do anh gửi — riêng "Không chất bảo quản" mâu thuẫn với nhãn JUMSTART (có chất bảo quản 211, 202), cần anh xác nhận.

## Cập nhật 2026-12-01 — Giấy tờ JUMSTART và Trà thảo mộc lên trang sản phẩm
- Anh Minh đưa PDF giấy tờ vào `raw/giấy tờ jumstar/` (bản tự công bố 12 trang + kiểm nghiệm 4 trang) và `raw/giấy tờ trà thảo mộc/` (bản tự công bố 19 trang + kiểm nghiệm 2 trang + 1 ảnh phiếu kiểm nghiệm Việt Tín). Đã chuyển từng trang sang JPG (`site/assets/img/san-pham/giay-to/jumstart-01..16.jpg`, `tra-thao-moc-01..22.jpg`) và gắn vào 2 trang sản phẩm giống G-Fiber: ô "Giấy tờ công bố" + mục "Giấy tờ công bố và kiểm nghiệm" (chỉ xem, không phóng to, không tải).
- **Lưu ý DEC-009:** các giấy tờ này in rõ tên công ty (NATURAL FARM ORGANIC), số tự công bố và dấu mộc, trong khi DEC-009 yêu cầu website không hiển thị các thông tin đó. Cần anh Minh xác nhận có để công khai giấy tờ nguyên bản không.
- Sửa lỗi: logo thương hiệu mới chỉ thay ở 19/29 trang; đã thay nốt 10 trang con (san-pham/, chinh-sach/) và thêm favicon cho toàn bộ.

## Cập nhật 2026-12-01 — Giai đoạn 2.1: Decap CMS (DEC-010)
- Anh Minh chọn hướng B (DEC-010). Đã làm: `site/content/blog/*.md` (10 bài) + `site/content/san-pham/*.json` (4 sản phẩm); `scripts/build.js` ghi nội dung vào đúng vùng đánh dấu `<!--CMS:...-->` trong HTML hiện có; `site/admin/` (Decap CMS, tiếng Việt, `config.yml`); `npm run dev` chạy web 8088 + máy chủ Decap 8081 + tự dựng lại khi lưu. Trang tổng quan cũ chuyển sang `site/admin/tong-quan.html`. Hướng dẫn: `production/tai-lieu/huong-dan-quan-tri-cms.md`.
- Đã kiểm thử thực tế: mở CMS, sửa tiêu đề 1 bài → file .md đổi → HTML dựng lại đúng → trả lại bản gốc; nội dung/ảnh trong bài giữ nguyên sau khi CMS lưu; trình sửa sản phẩm mở được. So sánh chữ hiển thị 10 bài và 4 sản phẩm với bản cũ: giống nhau, trừ khối "Bài viết liên quan" nay tự chọn (cùng nhóm trước, tối đa 6) và tiêu đề tìm kiếm/thẻ dùng tên thẻ.
- **Chưa kiểm thử:** tạo bài mới + upload ảnh qua CMS, xóa bài, chỉnh ảnh phụ sản phẩm, bật dùng trên mobile. Chưa nghiệm thu.
- **Chưa làm:** sửa thành phần/cách dùng/FAQ sản phẩm, trang giới thiệu, chính sách, video khách hàng (2.2); lưu lead (2.3); đưa online + đăng nhập + phân quyền (2.4, cần repo GitHub và hosting).
- Lưu ý: bài `bai-viet-demo-1.html` (cấu trúc cũ) không đưa vào CMS. Trong lúc làm có thay đổi chưa commit ở file khác (giấy tờ sản phẩm, logo...) do tiến trình khác — không đụng tới.

## Cập nhật 2026-12-01 — Trang Kết quả, menu Video, font, FAQ
- Thêm trang `site/ket-qua.html` (menu "Kết quả") theo bố cục trang mẫu tranthuytien.net/results: hero + thẻ nổi bật, 9 câu chuyện xen kẽ trái/phải, 3 ý mục tiêu, kêu gọi tư vấn. Dùng 10 ảnh trước/sau (2 ảnh số 9 và 10 là cùng một khách, đã ghép thành 1 ca trước/sau → trang có 9 ca) trong `raw/hình trước sau/` (đã nén, bỏ metadata, chat Zalo đã cắt bỏ phần tên người nhận) → `site/assets/img/ket-qua/`.
- **Lời kể chỉ mô tả những gì thấy trong ảnh/tin nhắn** (số đo ghi trên ảnh, ngày ghi trên ảnh, câu chat nguyên văn). KHÔNG bịa tên, tuổi, nơi ở, số kg, thời gian dùng, tên sản phẩm. Khi khách đồng ý, anh Minh bổ sung vào `ket-qua.html` (có ghi chú trong mã).
- Đổi tên mục "Câu chuyện khách hàng" → "Video" ở menu, chân trang, dải trên cùng, tiêu đề (đường dẫn `cau-chuyen-khach-hang.html` giữ nguyên để không gãy liên kết).
- Menu 9 mục không vừa trên màn hình 860–1099px nên chuyển sang menu ba gạch cho tới 1100px.
- Đổi font toàn web sang Be Vietnam Pro (lưu cục bộ `site/assets/fonts/`); thêm mục "Câu hỏi khách hàng hỏi nhiều nhất" (8 câu) ở trang chủ từ sheet câu hỏi khách.

## Cập nhật 2026-12-01 — Giai đoạn 1 (Lead → Google Sheets), DEC-011
- Đã lập trình: `integrations/google-apps-script/Code.gs` (nhận Lead, chống trùng, nhật ký, không ghi đè dữ liệu cũ, 21 cột), `HUONG-DAN.md`; `site/assets/js/main.js` (bắt UTM/click ID/first-last touch/landing/referrer/device, gửi form, hàng đợi gửi lại, chỉ báo thành công khi Sheet xác nhận, đẩy sự kiện `generate_lead` vào dataLayer không kèm thông tin cá nhân); CMS: Cài đặt → Tích hợp Google Sheets; khung kiểm tra kết nối/gửi thử trong `/admin/tong-quan.html`.
- Đã kiểm thử (Sheet GIẢ LẬP trong bộ nhớ chạy nguyên Code.gs): 12 kiểm thử logic đạt (`node scripts/test/lead.test.js`); thử trên trình duyệt: UTM giữ qua chuyển trang, form ghi đúng cột, lỗi → không báo thành công + giữ lại + tự gửi lại khi hết lỗi. 
- **CHƯA kiểm thử trên Google Sheet thật** và `lead_endpoint` đang để trống (form vẫn ở chế độ thử nghiệm) — chờ anh dán code Apps Script và gửi URL. Chưa có: Giai đoạn 2–4 (GA4/GTM/Pixel, Dashboard, CAPI), consent, phân quyền, Audit Log.
- (2026-12-01) Trang Kết quả: theo yêu cầu anh Minh, 2 ô số liệu đầu trang đổi thành "10.000+ khách hàng đồng hành" và "100% không nhịn đói". **Chưa có tài liệu chứng minh hai con số này** (cùng chữ với trang mẫu tranthuytien.net). Cần anh Minh xác nhận số liệu thật của Nguyễn Trà Giang trước khi công khai.
- (2026-12-01, cập nhật) Anh Minh đã triển khai Apps Script; địa chỉ đã nạp vào `site/content/cai-dat/tich-hop.json`. **Đã kiểm thử trên Google Sheet THẬT:** (1) tab trống → tự tạo tiêu đề 21 cột, ghi đúng cột; (2) gửi từ form trên trình duyệt (UTM/ttclid) → ghi dòng "Thành công", không lỗi CORS, hàng đợi rỗng; (3) gửi lại cùng Lead ID → bị chặn trùng, có ghi tab "Nhật ký đồng bộ". Còn 2 dòng thử "TEST - XÓA DÒNG NÀY" trong Sheet cần anh xóa. **Chưa thử trên Sheet thật:** mất kết nối/lỗi Google, SĐT trùng trong 2 phút. Chưa nghiệm thu; website chưa lên hosting nên khách thật chưa gửi được.

## Cập nhật 2026-12-01 — Giai đoạn 2 (Tracking cơ bản), DEC-012
- Đã lập trình: `main.js` module `NTGT` (12/13 sự kiện: page_view, view_item_list, view_item, view_quality_document, view_blog, search, click_zalo/messenger/hotline, form_start, form_submit, generate_lead; chưa có share_content do chưa có nút chia sẻ); banner đồng ý cookie + link "Cài đặt cookie" ở chân trang; GA4/GTM/Meta Pixel/TikTok Pixel/Clarity; thẻ xác minh Search Console (`build.js` chèn vào mọi trang); CMS "Tracking & Marketing" (`site/content/cai-dat/tracking.json`, kiểm tra định dạng mã khi dựng); khung "Tracking & Marketing" trong `/admin/tong-quan.html`.
- Đã kiểm thử trên trình duyệt với MÃ GIẢ: trước đồng ý không tải gì ngoài; sau đồng ý chế độ trực tiếp tải đủ GA4/Clarity/Meta/TikTok và sự kiện mang đúng product_id; chế độ GTM chỉ tải gtm.js (không có gtag/fbq/ttq/clarity trực tiếp); từ chối → không tải, không phát sự kiện; `generate_lead` chỉ sau khi Sheet lưu, event_id = Lead ID, không có họ tên/SĐT; Search Console chèn đủ 30/30 trang trên bản sao và gỡ sạch khi để trống.
- **Chưa kiểm thử:** có nhận dữ liệu thật ở GA4/Meta/TikTok/Clarity (cần mã thật của anh); thẻ trong GTM (anh/em phải cấu hình trong GTM); trên điện thoại. Mã đang để TRỐNG nên hiện website không đo lường và không hiện banner. Có thêm 1 dòng thử trong Sheet cần xóa.

## Cập nhật 2026-12-01 — Giai đoạn 3 (Dashboard Marketing), bản đầu
- Đã lập trình: `Code.gs` thêm `action=report` (số liệu gộp, khóa `ADMIN_KEY`, không trả tên/SĐT, loại dòng thử nghiệm, gộp nguồn về Facebook/TikTok/Google Ads/Google tự nhiên/Zalo/Referral/Direct/Khác); `site/admin/marketing.html` (lọc thời gian/nguồn/sản phẩm, thẻ chỉ số, Lead theo ngày/nguồn/sản phẩm/trang đích/chiến dịch/thiết bị/tình trạng xử lý, nút làm mới, ghi rõ nguồn dữ liệu, dùng được trên điện thoại).
- Đã kiểm thử: 16/16 logic (`node scripts/test/lead.test.js`, gồm báo cáo tắt khi thiếu khóa, sai khóa, không lộ SĐT, lọc, cấu trúc lạ); trên trình duyệt với Sheet GIẢ LẬP 24 lead/10 ngày: con số khớp dữ liệu mẫu, bộ lọc nguồn/sản phẩm/thời gian đúng, sai khóa báo đúng, điện thoại không tràn ngang.
- **Chưa làm / chưa thấy số thật:** truy cập (Sessions/Users/Page Views), lượt xem sản phẩm/bài, CTA click, tỷ lệ chuyển đổi, thời gian tương tác — hiện hiển thị "Chưa kết nối" (cần nối GA4 Data API, Giai đoạn sau, cần máy chủ/tài khoản dịch vụ). Dashboard với Sheet THẬT chưa xem được vì anh chưa dán `Code.gs` mới + đặt `ADMIN_KEY` (HUONG-DAN.md mục "Bật Dashboard"). Chưa có phân quyền theo vai trò (chỉ một mã ADMIN_KEY) và Audit Log.

## Cập nhật 2026-12-01 — Hoàn thiện sau Giai đoạn 3
- Chính sách bảo mật (`site/chinh-sach/bao-mat.html`): thêm mục "Cookie và công cụ đo lường" + đoạn về lưu nguồn truy cập và nơi lưu thông tin biểu mẫu. Là bản DEMO, cần anh/luật sư rà soát (trang đã có banner DEMO).
- Tăng số phiên bản `main.js?v=13`, `style.css?v=86` ở 30 trang để trình duyệt khách nhận bản mới.
- Kiểm tra 8 trang chính tải được, không lỗi console, không hiện banner cookie khi chưa cấu hình công cụ.
- **Giai đoạn 4 (Conversions API, TikTok Events API, đọc số GA4 vào Dashboard) đang CHỜ quyết định:** cần máy chủ giữ khóa bí mật (Apps Script công khai không an toàn cho việc này, xem DEC-011) + tài khoản GA4/Meta/TikTok thật.

## Cập nhật 2026-12-02 — Web đã lên hosting thật (tagacare.com) + chặn /admin/ (DEC-014)
- Phát hiện: web đã được đưa lên hosting thật tại `tagacare.com` (Cloudflare Pages, tự deploy từ nhánh `main` trên GitHub) từ trước, nhưng bản live đang dừng ở commit cũ (trước khi làm CMS/Lead/Tracking/Worker). Đã commit 47 file đang thay đổi + push → web live đã cập nhật đủ Giai đoạn 2–4 (xác nhận qua `main.js?v=14`, `lead_endpoint` có URL thật, `/admin/marketing.html` tải được).
- Đã gửi thử 1 lead thật qua form trên `tagacare.com` (tên "TEST - XOA DONG NAY") → xác nhận ghi đúng vào Google Sheet thật (Lead ID `L-20261202-c41b1a12`). **Trong Sheet hiện có 4 dòng test cần anh Minh xóa.**
- Phát hiện lỗ hổng: `/admin/tong-quan.html`, `/admin/` (Decap CMS), `/admin/marketing.html` đang **public, không đăng nhập** trên web thật — lộ ghi chú nội bộ. Anh Minh yêu cầu chặn trước.
- Đã làm (DEC-014): thêm `functions/admin/_middleware.js` — Cloudflare Pages Function chặn `/admin/*` bằng HTTP Basic Auth (đọc `ADMIN_USER`/`ADMIN_PASS` từ biến môi trường Cloudflare Pages). Chưa đặt 2 biến này thì mặc định CHẶN (503), không bị hở ra ngoài.
- **Cần anh Minh làm:** vào Cloudflare Pages → project → Settings → Environment variables, thêm `ADMIN_USER` và `ADMIN_PASS` (loại Secret) cho môi trường Production (và Preview nếu dùng) → Save → Deploy lại (hoặc đợi lần deploy kế tiếp). Sau đó mở `tagacare.com/admin/tong-quan.html` sẽ hỏi đăng nhập.
- **Đã xác nhận bằng curl thật trên tagacare.com:** `/admin/tong-quan.html`, `/admin/`, `/admin/marketing.html` đều trả **503** (bị chặn). Vị trí đúng mà Cloudflare Pages nhận là `site/functions/admin/_middleware.js` (Root directory của dự án là `site/`) — bản đặt ở gốc repo (`functions/`) không được Cloudflare dùng tới, đã xoá để khỏi trùng.
- **Đã kiểm thử xong:** anh Minh tự đặt `ADMIN_USER`/`ADMIN_PASS` trong Cloudflare Pages (AI hỗ trợ thao tác qua khung trình duyệt lúc anh đã đăng nhập sẵn); xác nhận bằng curl thật: không có mật khẩu → 401, sai mật khẩu → 401, đúng mật khẩu → 200 cho cả 3 trang `/admin/*`. Tài khoản đăng nhập đã gửi riêng cho anh Minh qua chat — KHÔNG ghi mật khẩu vào tài liệu này vì repo đang public trên GitHub.
- Thêm `site/robots.txt` + `site/sitemap.xml` (liệt kê toàn bộ trang công khai) cho SEO — đã lên web thật (`tagacare.com/robots.txt`, `/sitemap.xml` đều 200).
- Chưa nghiệm thu. Việc Basic Auth chỉ là chặn tạm — chưa phải phân quyền theo vai trò/Audit Log (xem DEC-014).

## Cập nhật 2026-12-02 — CMS sửa trực tiếp trên tagacare.com qua GitHub OAuth (DEC-015)
- Bối cảnh: anh Minh mở `tagacare.com/admin/` trên máy có chạy sẵn `npm run dev` nhưng vẫn báo lỗi "Failed to fetch" — kiểm tra xác nhận `localhost:8081` (decap-server) trả 403 Forbidden cho yêu cầu đến từ domain `tagacare.com` (CORS), nên dùng `tagacare.com/admin/` để sửa bài là không thể với kiểu backend "proxy" cũ.
- Anh Minh yêu cầu đổi sang sửa trực tiếp trên web thật, không cần bật máy cục bộ. Đã làm:
  - `site/admin/config.yml`: đổi `backend` từ `proxy` (localhost) sang `github` (repo `mkttaga68-pixel/tagacare`, nhánh `main`, `base_url: https://tagacare.com`, `auth_endpoint: api/auth`). Bỏ `local_backend`.
  - Thêm `site/functions/api/auth.js` (chuyển hướng sang GitHub xin quyền, có cookie `oauth_state` chống CSRF) và `site/functions/api/callback.js` (đổi mã lấy access token, trả về cho Decap qua `postMessage` theo đúng giao thức `authorization:github:success:{token,provider}`). Tham khảo cấu trúc từ `i40west/netlify-cms-cloudflare-pages` (BSD-3-Clause), đã kiểm tra verbatim qua agent fetch, có chỉnh thêm state-cookie.
  - Giữ nguyên lớp Basic Auth (`ADMIN_USER`/`ADMIN_PASS`, DEC-014) cho `/admin/*` — không đổi. 2 endpoint mới `/api/auth`, `/api/callback` nằm ngoài `/admin/`, không bị middleware đó chặn (cố ý, để popup đăng nhập GitHub chạy được).
- **Cần anh Minh làm (AI không có quyền vào tài khoản GitHub của anh để tạo OAuth App thay):** tạo GitHub OAuth App + lấy Client ID/Secret + nhập `GITHUB_CLIENT_ID`/`GITHUB_CLIENT_SECRET` vào Cloudflare Pages (xem hướng dẫn AI gửi trong chat / `production/tai-lieu/huong-dan-quan-tri-cms.md`).
- **Chưa kiểm thử:** đăng nhập CMS bằng tài khoản GitHub `mkttaga68-pixel` thật, sửa + lưu 1 bài blog thật (tạo commit lên GitHub) — chờ anh Minh tạo xong OAuth App và nhập 2 secret.
- Hệ quả cần nhớ: mỗi lần lưu trong CMS từ nay sẽ tạo 1 **commit thật lên nhánh `main`** trên GitHub (không qua Pull Request) — khác hẳn, trước đây lưu vào file trên máy, phải tự `git commit`/`push`. Ai đăng nhập được GitHub và có quyền ghi vào repo đều sửa được (không giới hạn theo `ADMIN_USER`/`ADMIN_PASS`).
- Chưa nghiệm thu.

## Cập nhật 2026-12-01 — Giai đoạn 4 (Cloudflare Worker), DEC-013
- Đã lập trình: `integrations/cloudflare-worker/` (Worker: `/api/event` → Meta CAPI + TikTok Events API cùng event_id, yêu cầu cờ đồng ý Marketing, allowlist Origin, giới hạn tần suất, không PII; `/api/ga4` đọc GA4 Data API bằng tài khoản dịch vụ, cần ADMIN_KEY; `/api/log`; `/api/health`), `wrangler.toml`, `HUONG-DAN-CLOUDFLARE.md`. Website: `main.js` gửi sự kiện lên Worker sau khi đồng ý; CMS thêm ô "Máy chủ Cloudflare Worker"; Dashboard Marketing hiện Sessions/Users/Page Views/view_item/view_blog/click_* từ GA4 + tỷ lệ chuyển đổi (Lead Sheet ÷ Sessions GA4, ghi rõ hai nguồn).
- Đã kiểm thử: `node scripts/test/worker.test.js` 10/10 (upstream GIẢ LẬP; chữ ký JWT RS256 đúng; không lộ bí mật; từ chối thiếu đồng ý/Origin lạ/sự kiện lạ; Meta lỗi không làm hỏng TikTok; chống spam); trên trình duyệt với Worker chạy máy + upstream giả: sự kiện gửi lên máy chủ trùng event_id với Pixel; Dashboard hiện số GA4 (giả) và tỷ lệ chuyển đổi đúng phép tính.
- **Chưa làm / chưa kiểm thử:** triển khai thật lên Cloudflare; gọi thật tới Meta/TikTok/GA4 (chưa có token/tài khoản); kiểm tra khử trùng thật trong Events Manager; thẻ GTM dùng event_id; TikTok Events API chưa thử với tài khoản thật (định dạng theo tài liệu v1.3, cần xác nhận khi chạy thật).
