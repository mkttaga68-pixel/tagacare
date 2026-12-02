---
tieu_de: "Log - Nhật ký nạp nguồn và thay đổi bộ não"
loai: "tong-quan"
ngay_tao: "2026-11-30"
ngay_cap_nhat: "2026-11-30"
nguon: []
trang_thai: "da-xac-minh"
tags:
  - "log"
---

# Log

## 2026-11-30 — Khởi tạo bộ não (Giai đoạn A–D)

- Kiểm kê thư mục làm việc: **trống**, chỉ có vault Obsidian mới (`.obsidian/`, `Chào mừng.md`).
  Không có source code, không có tài liệu dự án cũ nào tồn tại trước đó.
- Tiếp nhận nguồn gốc: MASTER PROMPT v2.0 do anh Minh paste trực tiếp vào chat →
  `raw/tai-lieu-du-an/master-prompt-ntg-project-brain-v2.md`.
- Nghiên cứu thực tế qua browser:
  - https://phanhongson.com.vn/ (trang chủ, desktop) → [[phanhongson-com-vn]]
  - https://nguyentragiang.vn/ (trang chủ, desktop) → [[nguyen-tra-giang-vn]]
  - Giới hạn: chỉ xem trang chủ, chưa xem trang con, chưa xem bản di động.
- Tạo cấu trúc thư mục đầy đủ theo master prompt (raw/, wiki/, project/, production/).
- Tạo CLAUDE.md, wiki/index.md, wiki/tong-quan.md, wiki/log.md.
- Tạo project/project-charter.md, roadmap.md, backlog.md, requirements.md, architecture.md,
  decisions.md, milestones.md, risk-register.md, issue-tracker.md, test-plan.md,
  acceptance-criteria.md, release-notes.md, PROJECT_PROGRESS.md.
- **Không** thực hiện Giai đoạn E (phân tích source code thực tế) vì chưa có source code.
- Dừng tại Giai đoạn F — báo cáo và chờ anh Minh phê duyệt (theo đúng chỉ thị Phần 20 master
  prompt).

## 2026-11-30 — Anh Minh duyệt "Bắt đầu MVP" → dựng khung MVP đầu tiên

- Ghi DEC-004 (stack: HTML/CSS/JS tĩnh, không backend) và cập nhật DEC-003 → đã phê duyệt.
- Khởi tạo git repo, commit bộ não tri thức (`chore: khoi tao bo nao...`).
- Dựng 16 trang HTML tại `site/` cho REQ-001 → REQ-010, mobile-first, nội dung demo đánh dấu
  rõ, dùng kênh liên hệ thật (hotline/Zalo/Messenger/YouTube) đã xác minh từ
  [[nguyen-tra-giang-vn]].
- Kiểm thử thực tế qua local static server + browser (desktop & mobile 375px): menu, sticky
  CTA, lead form (cả 2 nhánh lỗi/thành công) — xem `project/test-plan.md`.
- Cập nhật trạng thái từng REQ trong `backlog.md`, `PROJECT_PROGRESS.md`, `release-notes.md`
  (v0.1.0-mvp-draft), `architecture.md`.
- Chưa commit các file site/ mới (sẽ commit sau khi báo cáo anh Minh, trừ khi anh Minh yêu cầu
  khác).

## 2026-11-30 — Tiếp nhận master prompt "Xây dựng website" (chi tiết vai trò đội dev)

- Anh Minh paste một master prompt khác, chi tiết hơn, về việc xây WEBSITE thật (đóng vai
  đội ngũ dev: Architect/Full-stack/UI-UX/Backend/Frontend/DB/SEO/Security/QA) →
  [[master-prompt-xay-dung-website-v1]] (`raw/tai-lieu-du-an/master-prompt-xay-dung-website-v1.md`).
- Đối chiếu với bộ não hiện có: lộ trình 5 giai đoạn trong tài liệu mới (MVP sớm → CMS →
  Sales Share Center/chuyển đổi → SEO+Tracking+hiệu suất → Bảo mật/Backup/Hạ tầng) **khớp
  cấu trúc với roadmap.md hiện tại** (DEC-002, đã phê duyệt) — không cần sửa roadmap, chỉ bổ
  sung chi tiết chức năng cụ thể cho từng giai đoạn khi triển khai (vd: Phần 12 → GĐ3, Phần
  13–15 → GĐ2, Phần 15–19 → GĐ4, Phần 19–20 → GĐ5 của roadmap).
- Audit kỹ thuật thực tế (git status sạch, `site/` đã có 16 trang): Giai đoạn 1 của tài liệu
  mới đã **trùng khớp phần lớn** với REQ-001→REQ-010 đã lập trình — không audit lại từ đầu,
  không tạo backlog MVP thứ hai.
- Không tự quyết định đổi cấu trúc giai đoạn hay bắt đầu code mới — báo cáo lại cho anh Minh
  (theo Phần 25 tài liệu mới + CLAUDE.md mục 19) trước khi làm gì tiếp.

## 2026-11-30 — Xem MVP qua server, chốt DEC-005/DEC-006, nạp tiểu sử thật (REQ-002)

- Bật local static server cho `site/` (cổng 8088, `.claude/launch.json`), mở trong browser
  pane kiểm tra desktop + mobile 375px — không phát hiện lỗi hiển thị mới.
- Anh Minh trả lời 2 quyết định đang chờ: DEC-005 (bỏ hẳn công cụ BMI/tài khoản người dùng),
  DEC-006 (Nguyễn Trà Giang không liên quan ASLAN GLOBAL/TAGA) — đã ghi vào `decisions.md`,
  cập nhật `risk-register.md` (R-004 giảm thiểu), `backlog.md`.
- Anh Minh xác nhận dùng nguyentragiang.vn làm nguồn cho trang giới thiệu → đọc trực tiếp
  trang `/nguyen-tra-giang-la-ai/` (khác trang chủ đã khảo sát trước), phát hiện và sửa sai
  lệch bằng cấp so với tóm tắt cũ (trung cấp Dược, không phải "Dược sĩ"; đang học năm 2 YHCT).
  Cập nhật [[nguyen-tra-giang-vn]] mục 0 + viết lại `site/gioi-thieu.html` (diễn đạt lại, không
  copy nguyên văn). R-002 chuyển trạng thái "đã giảm thiểu".

## 2026-11-30 — Rà soát link + gỡ email TAGA theo DEC-006

- Kiểm tra toàn bộ link nội bộ trong `site/` (14 file HTML): không có link hỏng thực sự (các
  link `blog/index.html?cat=...` chỉ là query string lọc danh mục, không phải lỗi).
- Phát hiện footer `site/index.html` còn email `tagagroup@nguyentragiang.vn` — domain chứa
  "taga", mâu thuẫn DEC-006. Hỏi anh Minh → chọn gỡ hẳn. Đã xóa link email khỏi footer, giữ
  Hotline/Zalo/Messenger. Đã kiểm tra lại qua browser pane, xác nhận không còn email này ở
  bất kỳ trang nào trong site.

## 2026-11-30 — DEC-007: gỡ "Quà tặng" khỏi menu, blog chuyển hướng xoay quanh sản phẩm

- Anh Minh yêu cầu giữa phiên: (1) gỡ "Quà tặng" khỏi menu, (2) bài viết blog chỉ xoay quanh
  sản phẩm, không chia sẻ sức khỏe chung chung.
- Gỡ link "Quà tặng" khỏi nav + footer ở tất cả các trang có menu; giữ nguyên file
  `site/qua-tang.html` trên đĩa (không xóa, chỉ không còn truy cập qua điều hướng).
- Đổi toàn bộ chip/danh mục/demo liên quan "vấn đề sức khỏe" (Giảm cân, Xương khớp, Huyết áp…)
  sang nhóm sản phẩm (Chất xơ, Trà detox, Nội tiết nữ, Combo sản phẩm, Dinh dưỡng & sức khỏe
  khác, Hỏi đáp sản phẩm) ở: `index.html` (chip + form + bài viết nổi bật), `lien-he.html`
  (form), `blog/index.html` (chip + 6 bài demo), `blog/bai-viet-demo-1.html` (tiêu đề).
- Kiểm tra lại qua browser pane (cache-bust `?v=2`) — hiển thị đúng, không lỗi console.
- Ghi DEC-007 vào `decisions.md`, cập nhật REQ-003 (danh mục mới) và REQ-005 (tạm ẩn khỏi
  menu, chờ anh Minh quyết bỏ hẳn hay làm lại sau) trong `backlog.md`.

## 2026-11-30 — DEC-008 (màu thương hiệu) + REQ-011 (Câu chuyện khách hàng)

- Anh Minh yêu cầu: (1) màu chủ đạo giống nguyentragiang.vn, (2) rà soát thẩm mỹ toàn site,
  (3) bổ sung phần câu chuyện khách hàng vào web một cách logic.
- Truy cập trực tiếp nguyentragiang.vn, dùng `javascript_tool` đo computed style thực tế →
  xác nhận màu thương hiệu thật là `#00652E` (xanh lá đậm, dùng nhất quán ở logo/header/icon),
  khớp với màu đã ghi sẵn trong CLAUDE.md (`#174C37`/`#7BA68B`) — không phải màu cam đất
  `#c8793a` mà bản MVP đang dùng tạm (đã ghi chú "placeholder" từ đầu). Sửa toàn bộ
  `site/assets/css/style.css` + vài inline style còn sót sang xanh lá đậm. Ghi DEC-008.
- Rà soát lại thẩm mỹ qua browser pane (desktop + mobile, nhiều trang) sau khi đổi màu — nhất
  quán, không còn sót màu cam, độ tương phản ổn.
- Tạo trang mới `site/cau-chuyen-khach-hang.html` (REQ-011 — phát hiện đây là trang đã nêu
  trong CLAUDE.md mục 4 nhưng chưa từng có REQ/triển khai): 3 câu chuyện demo rõ nhãn, khung
  chờ video thật, disclaimer, CTA liên hệ. Thêm link menu (sau "Thông tin chất lượng", đúng
  thứ tự CLAUDE.md) trên toàn bộ 8 trang có nav, và khối rút gọn trên trang chủ (sau "Kiến
  thức sản phẩm", trước disclaimer sức khỏe — theo thứ tự khối gợi ý ở Phần 5 master prompt
  gốc: sản phẩm nổi bật → câu chuyện khách hàng → kiến thức). Kiểm tra nav mobile (hamburger,
  7 mục) + desktop (1200px, không tràn dòng) qua browser pane. Ghi REQ-011 vào `backlog.md`.

## 2026-11-30 — Nạp feedback thật (REQ-011) từ nguyentragiang.vn/feedback

- Anh Minh gửi nguồn thật: `nguyentragiang.vn/feedback` (redirect tới playlist YouTube công
  khai "Feedback Khách Hàng Giảm Cân", kênh chính thức Nguyễn Trà Giang — Sống Khỏe Mỗi
  Khoảnh Khắc, 48 video, 1 video hiện không xem được) và yêu cầu phân bổ giống cách
  phanhongson.com.vn trình bày trang `/phan-hoi-khach-hang` (nhóm theo chủ đề sức khỏe, mỗi
  nhóm có đoạn dẫn + card video + đếm số lượng).
- Khảo sát trực tiếp phanhongson.com.vn/phan-hoi-khach-hang để lấy đúng mẫu bố cục (chip tổng
  số theo nhóm → đoạn dẫn từng nhóm → card video thumbnail/thời lượng/tên → disclaimer).
- Duyệt toàn bộ playlist qua browser (cuộn + đọc accessibility tree) để lấy chính xác tiêu đề
  và video ID thật — không tự đoán ID. Phân loại 48 video thành 4 nhóm theo nội dung tiêu đề:
  Giảm cân & giảm mỡ toàn thân (41), Gan nhiễm mỡ & mỡ máu (2), Nội tiết & kinh nguyệt (2),
  Tuổi teen (1).
- Viết lại hoàn toàn `site/cau-chuyen-khach-hang.html`: bỏ nội dung DEMO hư cấu, thay bằng
  video thật (thumbnail qua `img.youtube.com`, link xem trực tiếp), có nguồn trích dẫn rõ,
  giữ nguyên disclaimer TPCN/sức khỏe. Cập nhật khối rút gọn trên trang chủ (3 video đại diện
  3 nhóm khác nhau, không dùng tên hư cấu nữa).
- Kiểm tra lại qua browser: thumbnail load đúng người/đúng số liệu ở cả 4 nhóm và trang chủ.
  Cập nhật `backlog.md` REQ-011 → trạng thái "đã lập trình với nội dung thật".

## 2026-11-30 — Hoàn thiện REQ-011: đưa đủ toàn bộ 47/47 video (không chỉ đại diện)

- Anh Minh hỏi lại đã lấy hết video feedback chưa — rà soát thấy mới hiển thị 11/47, còn ~35
  video trong nhóm "Giảm cân" chưa liệt kê.
- Quay lại playlist YouTube, cuộn tuần tự và đọc accessibility tree từng đoạn để lấy chính xác
  toàn bộ 47 video ID + tiêu đề (không đoán ID). Phát hiện 1 video (#19 "Gan nhiễm mỡ và đầu
  gối đau — cô Hoa") thuộc chủ đề gan/mỡ máu nhưng nằm giữa dải index của nhóm giảm cân — đã
  phân loại lại đúng nhóm, nâng nhóm "Gan nhiễm mỡ & mỡ máu" từ 2 lên 3 video, nhóm "Giảm cân"
  còn 41 (tổng đúng 47 = 41+3+2+1).
- Viết lại `site/cau-chuyen-khach-hang.html` với đầy đủ 47 thẻ video (thumbnail + link thật),
  không rút gọn nhóm nào. Kiểm tra qua JS: 47/47 ảnh load thành công, không lỗi console. Cập
  nhật `backlog.md` REQ-011 → "đã lập trình với nội dung thật, đầy đủ".

## 2026-11-30 — Bỏ số đếm cố định + phát video ngay tại trang (không mở YouTube)

- Anh Minh góp ý: (1) không ghi cứng "47 video" vì sau này còn nạp thêm; (2) bấm vào video
  phải xem được ngay, không chuyển hướng sang YouTube.
- Bỏ toàn bộ số đếm cố định (tổng + theo từng nhóm) ở `cau-chuyen-khach-hang.html` và khối
  trên trang chủ; sửa câu dẫn thành "sẽ cập nhật thêm theo thời gian".
- Đổi cơ chế hiển thị: thay `<a target="_blank">` mở tab YouTube bằng `<div class="video-embed"
  data-video-id="...">` (thumbnail + nút play phủ) — thêm xử lý trong `assets/js/main.js`:
  bấm vào thì chèn `<iframe>` nhúng từ `youtube-nocookie.com` (lazy-load, autoplay) ngay tại
  chỗ, áp dụng cho cả 47 video ở trang chi tiết lẫn 3 video rút gọn ở trang chủ. Thêm CSS
  `.video-embed`/`.play-badge` (khung tỉ lệ 16:9, nút play phủ giữa).
- Kiểm thử qua browser: lúc đầu tưởng không chạy do cache main.js cũ, sau khi tải lại trang
  sạch (navigate mới, không dùng lại tab cache) xác nhận bấm vào thumbnail phát video ngay tại
  trang, không rời trang. Dùng domain `youtube-nocookie.com` để giảm cookie theo dõi khi nhúng.

## 2026-11-30 — Viết lại hook cho các video tiêu đề "Feedback..." chung chung

- Anh Minh góp ý: tiêu đề kiểu "Feedback giảm 5kg" chưa đạt — cần hook, cần biết tên khách
  hàng, thay đổi ra sao, trước đây thế nào.
- Kiểm tra lại nguồn (mở từng video trên YouTube, xem mô tả) — xác nhận các video này KHÔNG có
  mô tả bổ sung và tiêu đề gốc không nêu tên cụ thể, nên không bịa tên riêng cho các video này
  (chỉ dùng "khách hàng"/"chị" đúng như đại từ gốc). Viết lại 8 tiêu đề theo cấu trúc hook
  trước/sau, chỉ dựa trên dữ kiện có thật trong tiêu đề gốc (số kg/cm, "cải thiện táo bón",
  "mặc áo dài không lộ bụng"...), không thêm chi tiết bịa đặt. Sửa thêm 1 tiêu đề tương tự
  thiếu hook ("Giảm gan nhiễm mỡ, mỡ máu" → có khung trước/sau).

## 2026-11-30 — Thử đọc transcript để lấy hook sát video hơn (giới hạn kỹ thuật)

- Anh Minh muốn hook bám sát nội dung thật từng video (như mẫu "20 ngày giảm 2kg và 10cm vòng
  bụng — cô Thanh, 56 tuổi"), yêu cầu đọc transcript video rồi mới viết hook.
- Kiểm tra trực tiếp: các video ngắn này (dạng ghi màn hình cuộc gọi video) **không có phụ đề/
  transcript** trên YouTube ("Không có phụ đề") — không thể đọc lời thoại dạng text.
- Giải pháp thay thế: xem từng khung hình thumbnail độ phân giải cao (`maxresdefault.jpg`) của
  8 video còn thiếu tên, vì nhiều video có gắn thẻ tên/tỉnh thật ngay trên hình (ví dụ "Chị
  Hương - Bình Thuận" đã thấy trước đó). Kết quả: phát hiện 1/8 video có tên thật chưa dùng
  ("Chị Hoàng - Tuyên Quang", chủ đề thải độc đường ruột) — đã cập nhật hook. 7 video còn lại
  chỉ có slide giáo dục chung chung (không gắn với khách hàng cụ thể) hoặc khung hình không có
  thẻ tên — giữ nguyên cách viết trung tính ("khách hàng/chị chia sẻ..."), không bịa tên.
- Chưa thử xem toàn bộ video (tua từng đoạn) để tìm tên qua hình ảnh xuất hiện giữa video —
  cần quyết định của anh Minh có đáng làm tiếp (tốn nhiều thao tác hơn, không chắc tìm thêm
  được tên) hay dừng ở mức hiện tại.

## 2026-11-30 — Rà soát logic/rõ nghĩa toàn bộ 47 tiêu đề video

- Anh Minh chỉ ra 2 lỗi: "Giảm 10kg mà vẫn tự tin diện đồ" (vô lý — giảm cân thì tự tin là
  chuyện thường, không phải nghịch lý) và "Giảm 3kg mỗi sáng" (dễ hiểu lầm là mỗi sáng giảm
  3kg, trong khi thực tế là áp dụng bí quyết mỗi sáng rồi giảm được 3kg theo thời gian). Yêu
  cầu rà soát lại toàn bộ.
- Đọc lại cả 47 tiêu đề, sửa 4 chỗ:
  - "Giảm 3kg mỗi sáng — chị Nga" → "Áp dụng bí quyết mỗi sáng, giảm 3kg — chị Nga".
  - "Giảm 10kg mà vẫn tự tin diện đồ — chị Tuyền" → "Giảm 10kg, dáng gọn, tự tin diện đồ —
    chị Tuyền" (bỏ tương phản "mà vẫn" vô lý).
  - "Gan nhiễm mỡ và đầu gối đau — kết quả sau 2 tháng của cô Hoa" → "Từng bị gan nhiễm mỡ,
    đau đầu gối — cô Hoa chia sẻ thay đổi sau 2 tháng" (tránh đọc nhầm thành đang mắc bệnh,
    không khẳng định đã khỏi bệnh — chỉ nói "chia sẻ thay đổi").
  - "Chị Hiền: kinh nguyệt không đều, rong kinh — bí quyết của chị" → thêm "từng" để rõ đây là
    tình trạng trước đây, không phải hiện tại.
- Các tiêu đề có cấu trúc "mà vẫn"/"mặc dù" còn lại (ví dụ "Sinh 4 lần mà vẫn về dáng nhanh
  chóng", "Ăn uống bình thường mà bụng vẫn giảm") đã kiểm tra lại — tương phản hợp lý (sinh
  nhiều lần/ăn bình thường vốn khó giảm cân nhanh), không cần sửa.

## 2026-11-30 — Viết lại toàn bộ 47 hook theo hướng gây tò mò (đặt mình vào vai khách hàng)

- Anh Minh góp ý: nhiều hook còn chung chung, cần tự hỏi "đọc tiêu đề này có tò mò muốn xem
  không" — nêu ví dụ 7 tiêu đề yếu (thiếu bối cảnh/tên/con số cụ thể).
- Nhận ra nguyên nhân: khi rút gọn tiêu đề gốc trước đó, đã vô tình cắt mất đúng phần tạo tò
  mò trong tiêu đề YouTube gốc (ví dụ "điều gì khiến chị bất ngờ nhất", "ai cũng bất ngờ khi
  gặp lại", "bật mí bí quyết", "nghe mà không tin nổi", câu hỏi trực tiếp "nếu bạn trên 40
  tuổi..."). Đã khôi phục lại các yếu tố này cho ~20 tiêu đề.
- Xem thêm thumbnail độ phân giải cao của 2 video còn chung chung để tìm tên/địa phương thật:
  phát hiện "Chị Trinh (Bình Phước)" và "Chị Hằng (Sóc Trăng)" — đều có chủ đề thật kèm theo
  (đầy hơi/chướng bụng). Cập nhật hook dùng tên thật này.
  thay cho cách viết trung tính "chị chia sẻ" liệt kê suông.
- Giữ nguyên tiêu đề mẫu anh Minh hài lòng ("20 ngày giảm 2kg và 10cm vòng bụng — cô Thanh, 56
  tuổi") làm chuẩn tham chiếu. Không bịa thêm tên/số liệu nào ngoài dữ kiện có thật trong tiêu
  đề gốc hoặc hình ảnh video. Kiểm tra lại qua browser — hiển thị đúng, không lỗi console.

## 2026-11-30 — Nâng cấp thẩm mỹ trang Câu chuyện khách hàng theo chuẩn trang mẫu

- Anh Minh muốn trang đẹp như trang mẫu phanhongson.com.vn. Mở lại
  phanhongson.com.vn/phan-hoi-khach-hang (desktop + mobile), chụp ảnh thật để lấy đúng mẫu
  thiết kế: chip bo tròn đậm nét có khung rõ, thẻ video sạch (ảnh lớn full-width, badge thời
  lượng đè góc dưới-phải ảnh, nút play hình tròn trắng ở giữa, tiêu đề đậm ngay dưới ảnh,
  không viền/khung rối mắt), tiêu đề nhóm nội dung có phân cấp rõ (màu xanh đậm, có đường kẻ
  trên ngăn cách giữa các nhóm).
- Áp dụng vào `assets/css/style.css`: thêm `.video-card`, `.vc-body`, `.vc-duration`,
  `.group-heading`, nâng cấp `.chip` (viền dày hơn, chữ đậm 800) và `.play-badge` (đổi từ
  vòng tròn đen sang vòng tròn trắng + icon xanh lá, khớp thương hiệu).
- Viết script Python chuyển đổi toàn bộ 47 thẻ video + 3 thẻ ở trang chủ sang cấu trúc mới
  (không sửa tay từng thẻ để tránh sai sót). Kiểm tra lại qua browser cả desktop và mobile —
  bố cục đẹp, nút play hoạt động đúng (đã bấm thử phát video thành công, thấy cả phụ đề thật
  khớp nội dung).

## 2026-11-30 — Thêm "Xem thêm" (ẩn bớt video) giống trang mẫu

- Anh Minh: trang vẫn chưa đẹp — trang mẫu chỉ hiện 2 dòng video rồi có nút "Xem thêm", không
  show hết 41 video một lần khiến các nhóm khác (Gan, Nội tiết, Teen) bị đẩy xuống quá xa.
- Mở lại phanhongson.com.vn/phan-hoi-khach-hang, xem đúng nút "Xem thêm N video" (viền tròn,
  chữ đậm, màu thương hiệu) để tham chiếu style.
- Áp dụng cho nhóm "Giảm cân & giảm mỡ toàn thân" (41 video, nhóm duy nhất nhiều hơn 1 hàng):
  hiện 6 video đầu (2 hàng x 3 cột desktop), 35 video còn lại nằm trong khối `hidden`, có nút
  "Xem thêm" ở dưới. Số lượng trên nút được JS tự đếm từ DOM (`group.children.length`), không
  ghi cứng — tránh lặp lỗi "số cố định" đã bị nhắc trước đó khi nạp thêm video sau này.
  3 nhóm còn lại (Gan 3, Nội tiết 2, Teen 1) đã vừa 1 hàng nên không cần nút.
- Kiểm thử: nút hiện đúng "Xem thêm 35 video" (sau khi phát hiện lệch 1 video do chia nhầm
  ranh giới 5/36, đã sửa lại đúng 6/35), bấm vào hiện đủ toàn bộ và nút tự ẩn. Kiểm tra cả
  desktop và mobile qua browser.

## 2026-11-30 — Bổ sung hình ảnh thật cho trang giới thiệu (REQ-002)

- Anh Minh: trang "Nguyễn Trà Giang là ai" cần lấy đủ nội dung + hình ảnh từ nguyentragiang.vn,
  bố cục đẹp/dễ đọc/không rối.
- Quay lại nguyentragiang.vn/nguyen-tra-giang-la-ai/, dùng JS liệt kê toàn bộ `<img>` thật trên
  trang để lấy đúng URL ảnh gốc (không đoán). Tìm được 3 file ảnh, nhưng phát hiện 1 trong 3
  ("Thiet-ke-chua-co-ten-2.png") chỉ là bản crop vuông trùng với ảnh chân dung chính — không
  phải khoảnh khắc khác. Chỉ giữ lại 2 ảnh thật duy nhất: chân dung áo trắng (dùng làm ảnh
  hero) và ảnh đời thường tại quán cà phê (dùng ở phần "gia đình/sứ mệnh").
- Tải 2 ảnh về `site/assets/img/gioi-thieu/` (không hotlink sang domain nguyentragiang.vn) để
  site tự chủ, không phụ thuộc site khác còn sống hay không.
- Thêm CSS bố cục `.bio-hero` (ảnh+chữ 2 cột desktop, 1 cột mobile) và `.bio-split` (xen kẽ
  ảnh/chữ, có biến thể `reverse`), dùng `object-position: top` để không cắt mất mặt khi ảnh
  dọc bị crop theo khung.
- Viết lại toàn bộ nội dung trang theo đúng cấu trúc thật trên nguyentragiang.vn (thêm phần
  "Vạn sự từ tâm", "Mạng xã hội — nơi lan tỏa nhận thức"), diễn đạt lại không copy nguyên văn.
  Phần "Mạng xã hội" giữ dạng chữ thuần (không ảnh) vì chỉ có đúng 2 ảnh thật, tránh lặp.
- Kiểm thử qua browser: 2/2 ảnh load thành công, không ảnh trùng, bố cục đẹp cả desktop (ảnh
  bên cạnh chữ) và mobile (ảnh xếp trên, chữ dưới). Cập nhật `backlog.md` REQ-002 — quay lại
  trạng thái chờ anh Minh xem lại bản mới trước khi nghiệm thu lại.

## 2026-11-30 — Rà soát lại thẩm mỹ trang giới thiệu (lần 2)

- Anh Minh: "chưa ổn, cần check lại thẩm mỹ" — không chỉ rõ chi tiết, tự kiểm tra lại bằng
  mắt qua browser (desktop + mobile) để tìm vấn đề cụ thể thay vì hỏi lại.
- Phát hiện nguyên nhân chính: banner cảnh báo đỏ/hồng `.demo-banner` (vốn dùng đúng chỗ ở
  các trang sản phẩm để cảnh báo dữ liệu demo) lại là thứ đầu tiên đập vào mắt trên một trang
  tiểu sử cá nhân — gây cảm giác báo động, phá vỡ tông sang trọng mà master prompt yêu cầu.
  H1 cũng hơi nhỏ so với một trang hero cá nhân.
- Sửa: tạo class `.source-note` mới (nền xanh nhạt trung tính, không phải đỏ cảnh báo) dùng
  riêng cho ghi chú "nguồn nội dung", chuyển xuống dưới hero (sau ảnh, trước blockquote) thay
  vì đặt đầu trang. Tăng cỡ `h1` ở desktop (1.9rem → 2.3rem, áp dụng toàn site, đã kiểm tra lại
  trang chủ không bị vỡ). Đổi `.bio-hero` từ `align-items:center` sang `align-items:start` cho
  cân đối hơn khi ảnh cao hơn khối chữ.
  Giữ nguyên `.demo-banner` đỏ cho các cảnh báo "dữ liệu demo" thật sự ở trang sản phẩm/blog.
- Kiểm tra lại qua browser desktop + mobile — bố cục sạch hơn hẳn, không còn cảm giác "báo
  động" ngay đầu trang.

## 2026-11-30 — Sửa ảnh quá to, mất cân đối với chữ (ảnh chụp màn hình thật từ anh Minh)

- Anh Minh gửi 2 ảnh chụp màn hình Chrome thật (màn hình rộng) cho thấy: ảnh cao vượt hẳn
  khối chữ bên cạnh, để lại khoảng trắng rất lớn — ảnh "to quá", "chữ với hình chưa cân đối".
- Nguyên nhân: `.bio-hero img`/`.bio-split img` dùng `aspect-ratio` co giãn theo độ rộng cột,
  nên ở màn hình rất rộng, cột ảnh rộng ra kéo theo ảnh cao vọt lên trong khi khối chữ ngắn
  không đổi theo.
- Sửa: bỏ `aspect-ratio`, chuyển sang chiều cao cố định bằng px (ảnh hero 320px mobile/380px
  desktop, ảnh bio-split 260px mobile/320px desktop) + `object-fit: cover`, không phụ thuộc độ
  rộng cột nữa. Đổi tỉ lệ cột (`1.2fr/0.8fr` hero, `0.8fr/1.2fr` split) để chữ chiếm ưu thế hơn
  ảnh. Kiểm tra lại ở độ rộng 1800px (giả lập màn hình thật của anh Minh) — cân đối rõ rệt, hết
  khoảng trắng thừa. Kiểm tra lại mobile — vẫn đẹp.

## 2026-11-30 — Đổi sang nội dung NGUYÊN VĂN đầy đủ, không diễn đạt lại

- Anh Minh yêu cầu rõ ràng, dứt khoát: bắt buộc lấy hết nội dung bài "NGUYỄN TRÀ GIANG LÀ AI?"
  trên nguyentragiang.vn, giữ nguyên, không tự ý bổ sung hoặc cắt bớt — thay cho cách làm
  trước đó (diễn đạt lại để tránh trùng lặp SEO/bản quyền).
- Đọc lại toàn văn trang nguồn qua browser (get_page_text), xác nhận đã có đầy đủ: tiêu đề
  phụ, tác giả, ngày đăng, toàn bộ ~19 đoạn văn + 7 heading phụ theo đúng thứ tự gốc.
- Viết lại hoàn toàn `site/gioi-thieu.html`: thay mọi câu đã diễn đạt lại bằng nguyên văn từng
  chữ của bài gốc, giữ đúng thứ tự heading (kể cả tiêu đề phụ `"Vạn sự từ tâm" – Triết lý kinh
  doanh khác biệt`). Bỏ mục "Hành trình đã làm" (danh sách bullet do AI tự tóm tắt thêm trước
  đó, không có trong bài gốc) để đúng tinh thần "không tự ý bổ sung". Đặt 2 ảnh thật (chân dung
  áo trắng, ảnh đời thường quán cà phê) vào đúng vị trí tương ứng trong bài như trang gốc.
  Giữ phần "Vì sao nên tin tưởng" (card 3 ô) và disclaimer vì đây là khối UI/niềm tin của
  riêng website mới, không phải nội dung trích từ bài — không tính vào phạm vi "nguyên văn".
- Kiểm tra lại qua browser: tiêu đề, tác giả/ngày đăng, ảnh hiển thị đúng, không lỗi console.

## 2026-11-30 — Bài blog nháp đầu tiên: chất xơ yến mạch và vỏ hạt mã đề

- Anh Minh duyệt 5 thành phần thiên nhiên (yến mạch, vỏ hạt mã đề, bột rau má, lá sen, cỏ ngọt).
  Viết trước 2 bài cho yến mạch và vỏ hạt mã đề (chất xơ, có nguồn khoa học rõ nhất).
- Nguồn khoa học xác minh qua tìm kiếm: PubMed 21631511 (Nutr Rev 2011, yến mạch ≥3 g beta-glucan
  giảm LDL/cholesterol ~5–10%), PubMed 25411276 (Am J Clin Nutr 2014 phân tích gộp), PMC1847683
  (Queenan 2007). Psyllium và táo bón: chỉ có GutCited (tổng hợp), CHƯA đối chiếu nghiên cứu gốc —
  cần kiểm tra trước khi đăng.
- Bài dài ~900 từ, theo 5W1H (là gì, ai, khi nào, dùng lúc nào, vì sao, như thế nào), ngôn ngữ gần
  gũi, không nhắc tuổi tác, không hứa giảm cân/chữa bệnh, có lưu ý an toàn và disclaimer.
- Ảnh sản phẩm lấy từ raw/ (ly trà phòng khách, hộp sản phẩm, hộp cùng bột yến mạch), nén còn
  1400px trong site/assets/img/blog/.
- Trang: site/blog/chat-xo-yen-mach-va-vo-hat-ma-de.html, đánh dấu "Bản nháp — chờ anh Minh duyệt".
  Đã thêm vào danh sách blog với nhãn "Bản nháp chờ duyệt". Kiểm tra qua browser: 3/3 ảnh load.
- Chưa rõ: quan hệ Trà Giang với CÔNG TY TNHH NATURAL FARM ORGANIC (nhà sản xuất trên nhãn) — bài
  chưa nêu tên nhà sản xuất; cần anh xác nhận (DEC-006).

- Đổi cách xưng hô trong bài nháp theo yêu cầu anh Minh: tác giả xưng "Trà Giang", người đọc gọi
  là "các anh/chị" (không dùng "mình"/"bạn"). Đã kiểm tra trong trang: không còn "mình"/"bạn".

- Thay toàn bộ nội dung bài nháp bằng bản anh Minh gửi (giữ nguyên câu chữ, bản "Bí quyết bổ sung
  chất xơ... Thói quen 30 giây mỗi sáng"). Cập nhật tiêu đề trong danh sách blog và giữ nhãn "Bản nháp".
  Cảnh báo cần anh xem trước khi đăng: tiêu đề và thân bài dùng cụm "hỗ trợ giảm cân", "làm đầm dạ dày",
  "bảo vệ sức khỏe tim mạch", "giảm cholesterol" — đây là công dụng cụ thể của thực phẩm bảo vệ sức
  khỏe, cần đối chiếu quy định quảng cáo (R-005) trước khi đăng. Bài vẫn dùng "anh chị" (không đổi
  sang "các anh/chị" như yêu cầu trước đó).

## 2026-11-30 — Anh Minh duyệt bài blog chất xơ (yến mạch và vỏ hạt mã đề)

- Anh Minh duyệt nội dung bài "Bí quyết bổ sung chất xơ... thói quen 30 giây mỗi sáng" đúng như bản
  đã gửi (giữ nguyên câu chữ, 3 ảnh sản phẩm). Gỡ nhãn "Bản nháp" khỏi trang bài và danh sách blog.
- Bài hiện có trên website (chạy local). Chưa đưa lên mạng công khai: chưa có hosting/tên miền
  được chọn, theo quyết định hạ tầng để sau.
- Cảnh báo vẫn giữ nguyên trong nhật ký: cụm công dụng "hỗ trợ giảm cân", "bảo vệ sức khỏe tim mạch"
  và quan hệ với Natural Farm Organic chưa được xác minh độc lập (R-005, DEC-006).

## 2026-11-30 — Chỉnh thẩm mỹ trang Cẩm nang & Blog

- Anh Minh nhận xét: giao diện blog chưa đẹp, bố cục chưa cân đối. Đã sửa:
  - Bài mới có ảnh minh họa; các bài demo có khung "Ảnh minh họa" cùng chiều cao, không còn
    thẻ trống lệch.
  - Banner đỏ "DEMO" đổi thành ghi chú trung tính.
  - Nút chủ đề thu nhỏ trên điện thoại, xếp gọn hơn.
- Đã kiểm tra trên desktop và điện thoại.

## 2026-11-30 — Bố cục bài blog 2 cột theo drngoc.vn, cột phải là feedback khách hàng

- Anh Minh gửi trang mẫu drngoc.vn/uong-thuoc-nam-co-hai-gan-khong/ và yêu cầu kiểm tra giao diện,
  cột phải hiện danh sách feedback khách hàng.
- Đã xem trang mẫu trên browser: bài nằm trong thẻ trắng bo góc bên trái, cột phải gồm các khối trắng
  có tiêu đề nhỏ chữ hoa kèm gạch xanh đầu dòng, cuối là khối kêu gọi liên hệ.
- Áp dụng cho `site/blog/chat-xo-yen-mach-va-vo-hat-ma-de.html`: lớp mới `.article-layout`, `.article-main`,
  `.article-side`, `.side-box` trong style.css. Cột phải có khối "Phản hồi khách hàng" (4 video thật, bấm
  xem ngay tại chỗ, chọn các video liên quan bụng/chướng bụng/thải độc đường ruột) và khối "Cần Trà Giang
  tư vấn?" (Zalo). Trên điện thoại, cột phải xuống dưới bài. Cột phải dính khi cuộn trên desktop.
- Đã kiểm tra desktop (1300px) và điện thoại. Chưa áp dụng cho trang danh sách blog hay bài khác.

## 2026-11-30 — Bài chất xơ: bỏ nguồn tham khảo, thêm bài liên quan, ảnh minh họa yến mạch

- Anh Minh yêu cầu: bỏ phần "Nguồn tham khảo"; cuối bài hiện các bài liên quan; khi nói vỏ hạt mã đề và
  yến mạch cần có ảnh minh họa.
- Đã bỏ khối "Nguồn tham khảo" (các link PubMed/GutCited). Lưu ý: bài vẫn nêu số liệu Nutrition Reviews
  2011 và Am J Clin Nutr 2014 trong thân bài (theo bản anh Minh duyệt) nhưng không còn link dẫn nguồn.
- Thêm mục "Bài viết liên quan" (3 thẻ) cuối bài. Hiện mới có 3 bài demo (chưa có bài thật khác) nên
  các thẻ gắn nhãn "(demo)" và khung "Ảnh minh họa"; sẽ thay bằng bài thật khi viết xong lá sen, rau má, cỏ ngọt.
- Ảnh yến mạch: cắt cận cảnh từ ảnh sản phẩm trong raw/ (yến mạch, bột rau, bông lúa) -> `site/assets/img/blog/yen-mach-can-canh.jpg`.
- CHƯA CÓ ảnh minh họa vỏ hạt mã đề: trong raw/ không có ảnh nguyên liệu này; cần anh Minh cung cấp
  ảnh (không tự dùng ảnh stock/AI để tránh sai nguồn và bản quyền).
- Anh Minh gửi ảnh cây mã đề -> lưu `site/assets/img/blog/cay-ma-de.png` (bản gốc ở raw/) và đặt vào phần
  "Vỏ hạt mã đề" trong bài, chú thích "Cây mã đề – vỏ hạt là nguồn chất xơ". Đã kiểm tra hiển thị.
  Đủ ảnh minh họa cho cả vỏ hạt mã đề và yến mạch.
- Anh Minh gửi ảnh yến mạch (tô gỗ, thìa, bông lúa) để thay ảnh cắt từ ảnh sản phẩm. Đã thay bằng
  `site/assets/img/blog/yen-mach.jpg` (bản gốc lưu ở raw/), xóa ảnh cắt cũ, sửa alt/chú thích cho khớp.

## 2026-11-30 — Bài blog nháp thứ 2: lá sen và Trà thảo mộc

- Viết bài nháp "Lá sen và ly trà thảo mộc sau bữa tối..." (~1000 từ, hook + H2 theo cấu trúc bài chất xơ đã duyệt,
  xưng "Trà Giang", gọi "anh chị"). Trang: site/blog/la-sen-va-tra-thao-moc.html, gắn nhãn "Bản nháp — chờ anh Minh duyệt".
  Dùng layout 2 cột có cột phải feedback khách hàng + khối Zalo; ảnh Trà thảo mộc lấy từ raw/.
- Bằng chứng khoa học (đã kiểm tra): chỉ có 1 RCT nhỏ trên người (PMID 34852695, Nat Prod Res 2022, n=60, 12 tuần, CHIẾT XUẤT lá sen
  chứ không phải trà: giảm mỡ toàn thân; nam giảm thêm mỡ nội tạng và vòng eo) + các nghiên cứu trên chuột (PubMed 16495025...).
  Bài nói rõ mức bằng chứng này, không hứa giảm cân; không dùng link nguồn (theo yêu cầu anh Minh).
- Cần anh xem: (1) Trà thảo mộc có Phan tả diệp (lá senna, thường dùng nhuận tràng) — bài chưa nhắc, cân nhắc thêm lưu ý;
  (2) chưa có ảnh lá sen riêng — cần anh cung cấp; (3) 4 video feedback ở cột phải là video giảm cân/thải độc chung, chưa xác minh
  khách dùng đúng sản phẩm Trà thảo mộc; (4) nhãn Trà thảo mộc ghi cảnh báo "người rối loạn cảm" mờ, cần đối chiếu bao bì;
  (5) quan hệ Natural Farm Organic (DEC-006) vẫn chưa xác nhận.
- Đã thêm bài vào danh sách blog (nhãn bản nháp) và vào mục "Bài viết liên quan" của bài chất xơ (thay 1 thẻ demo).

## 2026-11-30 — Thay nội dung bài lá sen bằng bản anh Minh cung cấp
- Bài `la-sen-va-tra-thao-moc.html` được thay toàn văn bằng văn bản anh Minh dán (giữ nguyên chữ), tiêu đề mới "Bí quyết nhẹ bụng, hỗ trợ giảm cân tự nhiên từ lá sen sau bữa tối".
- Ảnh lá sen anh cung cấp lưu tại site/assets/img/blog/la-sen.jpg; chèn sau đoạn mở đầu. Giữ ảnh ly trà (đầu bài) và hộp thảo mộc (mục sản phẩm).
- Vẫn gắn nhãn "Bản nháp" chờ anh duyệt đăng.

## 2026-11-30 — Duyệt và đăng bài lá sen
- Anh Minh duyệt; bỏ nhãn "Bản nháp" ở bài và danh sách blog. (Chỉ đăng trên site cục bộ; chưa có hosting/tên miền.)

## 2026-11-30 — Đăng bài "Bớt nửa chén cơm, đi bộ thêm nửa tiếng mà cân vẫn đứng yên"
- Anh Minh dán toàn văn và yêu cầu đăng; giữ nguyên chữ. Trang: site/blog/bot-nua-chen-com-can-van-dung-yen.html (không nhãn nháp), thêm vào danh sách blog và "Bài viết liên quan" của 2 bài kia.
- Ảnh: "Mỡ và cơ" (anh gửi) ở đầu bài; 2 ảnh Combo 3 sản phẩm lấy từ raw/ (#6 bếp, #2 ly nước xanh) ở mục combo.
- Đã phiên âm video QC 2 Final (transcript trong raw/tai-lieu-tham-khao/transcript-video-quang-cao/); 4 video QC còn lại đang chạy nền.
- Cần anh xem: (1) bài nhắc "sau tuổi 30" (trái quy tắc không nhắc tuổi); (2) cụm "độc tố/thải độc/tống xuất", "70–80% miễn dịch", "chất thải sẫm màu": nên rà theo R-005; (3) trà thải độc có phan tả diệp (nhuận tràng) — chưa có lưu ý an toàn tương ứng.

## 2026-11-30 — Làm lại header theo bố cục phanhongson.com.vn (chỉ tham khảo bố cục)
- Header 3 tầng trên mọi trang (12 file): thanh xanh đậm (hotline, Zalo, Thông tin chất lượng, Phản hồi khách hàng) · logo + ô tìm kiếm + khối "Tư vấn miễn phí 0938.543.222" · thanh menu xanh (sticky) + nút Zalo vàng. Mobile: logo + thanh "Menu" ☰.
- Ô tìm kiếm chạy phía client trên danh sách trang/bài (main.js, INDEX) — khi thêm bài mới cần thêm vào INDEX.
- Cố ý KHÔNG sao chép các dòng của site mẫu: Facebook/YouTube (chưa có link kênh thật), "giao hàng toàn quốc, kiểm hàng", "100% chính hãng có giấy công bố" (chưa xác minh với anh Minh).

## 2026-11-30 — Làm lại bố cục 3 bài blog + cột phải trượt theo (tham khảo drngoc.vn)
- Phân tích bài mẫu drngoc.vn/uong-thuoc-nam-co-hai-gan-khong: lưới 780px + 340px (khoảng cách ~30), nền trang xám xanh nhạt (#f6f8fb), bài nằm trong thẻ trắng bo góc 12px viền mảnh, cột phải gồm các thẻ trắng cùng kiểu; chỉ có thanh menu là sticky — cột phải của site mẫu thực ra đứng yên (position static).
- Lỗi cũ của site mình: cột phải đã sticky nhưng cao ~1220px > màn hình 900px nên phần dưới (CTA Zalo) bị cắt, không với tới được.
- Đã làm: nền trang xanh nhạt; breadcrumb; hàng meta (chuyên mục · Trà Giang · số phút đọc tính từ số chữ thật); tiêu đề lớn; chữ 1.04rem/1.85; h2 có vạch xanh; cột phải sticky (JS tính top theo chiều cao cột và màn hình) gồm Mục lục tự sinh + highlight mục đang đọc, 3 phản hồi khách dạng hàng nhỏ (bấm mở cửa sổ phát), khối CTA Zalo; thanh tiến độ đọc mảnh màu vàng trên cùng; mobile xếp dọc, ẩn mục lục.
- Áp dụng cho 3 bài: bot-nua-chen-com..., la-sen-va-tra-thao-moc, chat-xo-yen-mach-va-vo-hat-ma-de. Bài mới sau này: copy cấu trúc từ một trong 3 bài này.

## 2026-11-30 — Phiên âm 4 video QC (xong)
- Đã phiên âm: QC 2 Final, QC 3 Final, QC 3 loại nước, QC Fiber + TDR → raw/tai-lieu-tham-khao/transcript-video-quang-cao/*.txt (Whisper medium, có lỗi chính tả ASR; đối chiếu video gốc khi trích).
- Phát hiện: bài blog "Bớt nửa chén cơm..." gần như là kịch bản video "QC Fiber + TDR". Thành phần Trà thảo mộc (docx nhãn): Phan tả diệp đứng ĐẦU danh sách, rồi lá sen, mã đề...; video gọi chính trà này là "trà thải độc ruột", uống tối để sáng đi vệ sinh. Phan tả diệp = vị nhuận tràng → bài lá sen ("không làm phiền giấc ngủ", "nhẹ nhàng") chưa nói điều này. CẦN lưu ý an toàn.
- Chưa phiên âm: "Thói quen buổi sáng" và 5 video "Bản sao của 1,2,6,7,9".
- 2026-11-30: thay thumbnail bài lá sen bằng ảnh anh gửi (la-sen-thumbnail.jpg) ở danh sách blog và mục bài liên quan; ảnh đầu bài giữ nguyên vì thumbnail đã có sẵn tiêu đề.
- 2026-11-30: thay thumbnail bài 'Bớt nửa chén cơm...' bằng ảnh anh gửi (bot-nua-chen-com-thumbnail.jpg) ở danh sách blog và mục bài liên quan.

## 2026-11-30 — Sản phẩm thật + trang chi tiết sản phẩm (tham khảo bố cục phanhongson.com.vn)
- Thay toàn bộ 5 sản phẩm DEMO ở trang chủ và san-pham.html bằng 3 sản phẩm thật từ docx trong raw/: G-Fiber Complex (đứng đầu, dùng ảnh anh gửi), Trà thảo mộc, Nước uống thảo mộc hỗn hợp JUMSTART. Số tự công bố lấy từ nhãn (12, 03, 05/NATURAL FARM ORGANIC/2026). Giá: "Liên hệ tư vấn" (chưa có giá thật).
- Mỗi thẻ bấm vào dẫn tới trang chi tiết: site/san-pham/{g-fiber-complex,tra-thao-moc,jumstart}.html — breadcrumb, gallery ảnh (bấm ảnh nhỏ đổi ảnh lớn), tóm tắt, 3 huy hiệu, khối tư vấn (Zalo/Gọi), thông tin trên nhãn (thành phần, cách dùng, bảo quản, cảnh báo, bảng dinh dưỡng), đơn vị chịu trách nhiệm, video khách hàng, đọc thêm, disclaimer.
- Cố ý không chép từ web mẫu: "chính hãng Nhật", "giấy XNQC", "kiểm hàng trước khi thanh toán", "miễn phí giao hàng" (chưa xác nhận); không viết công dụng ngoài những gì có trên ảnh/nhãn.
- Trang Trà thảo mộc liệt kê đúng nhãn có phan tả diệp; chưa thêm cảnh báo nhuận tràng riêng (chờ anh Minh duyệt).
- Cần anh xác nhận: giá, ảnh gallery, video feedback thật theo từng sản phẩm; hộp bao nhiêu gói của G-Fiber.

## 2026-11-30 — Làm lại sâu trang chi tiết sản phẩm theo web mẫu (có biểu mẫu để lại thông tin)
- Phân tích trang sản phẩm phanhongson.com.vn (cấu trúc, không chép nội dung): cột trái dính theo khi cuộn (ảnh + dãy ảnh nhỏ + 3 ô "Giấy công bố/Video khách hàng/Người tư vấn" + nút Gọi/Zalo); cột phải (nhãn nhóm, H1, tóm tắt, 3 huy hiệu, giá, BIỂU MẪU nhận báo giá: họ tên, SĐT, "thêm câu hỏi/chỉ muốn nhắn Zalo" thu gọn có radio Zalo/Gọi lại, ô bẫy spam, nút vàng, dòng riêng tư); các khối thẻ có thanh tiêu đề (khách hàng nhận xét dạng cuộn ngang, đọc hiểu, thông tin sản phẩm dạng lưới, giá/ưu đãi, giấy tờ, bài liên quan, FAQ), dải CTA xanh có biểu mẫu thứ hai, sản phẩm cùng nhóm, thanh gọi/Zalo cố định trên mobile.
- Đã làm lại 3 trang site/san-pham/*.html đúng cấu trúc trên. Bỏ: giá/ưu đãi/giấy tờ/"chính hãng Nhật"/"kiểm hàng" (chưa có dữ liệu xác nhận). Thêm: "Đọc hiểu qua từng dòng nhãn", FAQ 5 câu, ô số tự công bố, mục sản phẩm khác.
- Biểu mẫu (2 cái/trang): kiểm tra tên + SĐT (0xxxxxxxxx), ô bẫy spam. CHƯA lưu dữ liệu: bản MVP chỉ báo "bản thử nghiệm: chưa lưu"; cần anh Minh chọn nơi nhận (Google Sheet/Apps Script, Zalo OA, CRM...) — REQ-006.
- Trang Trà thảo mộc có khối ghi rõ phan tả diệp đứng đầu thành phần + lưu ý hỏi bác sĩ (nội dung do AI soạn, chờ anh Minh duyệt).

## 2026-11-30 — Làm lại thẻ sản phẩm giống thẻ mẫu
- Thẻ sản phẩm (trang chủ, san-pham.html, mục "Sản phẩm khác" trong trang chi tiết) làm lại theo thẻ web mẫu: khung viền mảnh bo góc, ảnh lồng trong thẻ bo góc, đường kẻ, nhóm viết hoa màu xanh, tên đậm tối đa 3 dòng, "Xuất xứ: Việt Nam", dòng số tự công bố nhỏ, giá chữ đỏ ("Liên hệ tư vấn"), một nút xanh "Xem chi tiết & nhận tư vấn".
- Ảnh Trà thảo mộc và JUMSTART đang là ảnh chụp sản phẩm (chưa có banner quảng cáo đồng bộ như G-Fiber) — nếu anh có banner vuông tương tự sẽ thay vào cho đẹp đều.

## 2026-11-30 — Rà soát toàn diện bố cục · thẩm mỹ · hiệu ứng (theo yêu cầu "sửa từng chi tiết nhỏ nhất")
- Đo tự động (tràn ngang, ảnh lỗi, cỡ chữ, tương phản, vùng bấm, hiệu ứng rê chuột) trên 9 trang ở màn hình rộng và điện thoại: không tràn ngang, không ảnh lỗi. Sửa: chữ <12px, vùng bấm nhỏ (logo, "Xem tất cả phản hồi"), màu số tự công bố thấp tương phản, dải sáng thừa dưới chân trang, 17 nút/thẻ không có hiệu ứng chuyển.
- Hiệu ứng chung: cuộn mượt, tô chọn chữ, viền focus vàng, nút nâng nhẹ khi rê chuột/nhấn xuống khi bấm, thẻ nâng + đổ bóng, ảnh bài viết phóng nhẹ, chip đổi màu, thanh menu đổ bóng khi cuộn, nút "lên đầu trang", hiện dần khi cuộn tới (có stagger; tắt khi người dùng chọn giảm chuyển động).
- Trang chủ làm lại: hero có ảnh + 2 thẻ nổi, 4 thẻ niềm tin, sản phẩm thật, giới thiệu ngắn Trà Giang (nguyên văn tiểu sử đã duyệt), 3 bài viết thật (bỏ 3 bài demo), video khách hàng, dải CTA xanh có biểu mẫu; bỏ banner đỏ "MVP/DEMO".
- Cẩm nang: bỏ 5 thẻ demo, thêm chip lọc chủ đề hoạt động (Tất cả/Chất xơ/Trà thảo mộc/Combo), nút "Đọc bài viết →". Bài viết liên quan: bỏ thẻ demo. (File blog/bai-viet-demo-1.html còn trên ổ đĩa nhưng không còn liên kết tới.)
- Liên hệ: 2 cột (biểu mẫu + 3 bước tư vấn + văn phòng/hotline), thẻ liên hệ có icon động. Thanh trên thêm liên kết YouTube kênh @nguyentragianghealth (lấy từ trang Liên hệ cũ).
- Thông tin chất lượng: viết lại thành bảng 3 sản phẩm + số tự công bố (bỏ các câu cam kết chưa xác minh: XNQC, nhãn phụ nhập khẩu, kiểm hàng trước khi thanh toán).
- Footer thống nhất 21 trang (kể cả 6 trang chính sách vốn còn header cũ); bỏ dòng "bản MVP/demo".
- Còn lại: tiêu đề video khách hàng ở trang chủ có cụm "hết gan nhiễm mỡ & mỡ máu" (nên rà theo R-005); 6 trang chính sách vẫn là khung demo cần rà soát pháp lý; trang qua-tang.html (ẩn khỏi menu) còn nội dung demo.

## 2026-11-30 — Sao chép số đo thẻ/khung sản phẩm từ web mẫu, sửa ảnh bị cắt, bỏ câu "chưa mua cũng không sao"
- Đo trực tiếp trang sản phẩm phanhongson.com.vn: container 1200, khung "psec" (thanh tiêu đề 62px, viền dưới xanh 2px, thân đệm 20px), lưới 4/3/2 cột khoảng cách 14px, thẻ 280x463 bo 10px viền #e2e9e4, ảnh 258px, chữ nhóm 11.2px/tiêu đề 14px/giá 16px (đỏ #e23b3b)/nút 12px cao 32px bo 8px, hover nâng 2px + viền xanh + đổ bóng trong 0.15s. Đã áp đúng số đo cho thẻ sản phẩm (trang chủ, trang Sản phẩm, mục "Sản phẩm khác"): thẻ ra 279x462 khi container 1200. Chi tiết sản phẩm: lưới 0.95fr/1fr, gap 24px, bo 16px.
- Bỏ dòng "Xuất xứ" khỏi thẻ sản phẩm theo yêu cầu anh Minh.
- Sửa ảnh bị cắt sai: ảnh giới thiệu ở trang chủ (khuôn mặt bị đẩy xuống đáy khung) → làm bản cắt riêng doi-thuong-quan-cafe-cat.jpg 4:3; ảnh bài chất xơ ở thẻ → chat-xo-thumbnail.jpg 2:1 thấy đủ hộp sản phẩm. Đã quét toàn bộ ảnh cover trên 5 trang: chỉ còn ảnh JUMSTART hiển thị 66% (hộp nằm giữa, không mất nội dung).
- Bỏ câu "chưa mua cũng không sao" (và các biến thể) ở toàn bộ 11 trang, kể cả trong 3 bài blog (câu ngoặc đơn cuối phần mời Zalo) — bài blog là văn bản anh dán; nếu muốn khôi phục ở bài blog, lấy lại từ lịch sử trò chuyện.
- Hiệu ứng "hiện dần khi cuộn" nay tự gỡ sau khi chạy xong để hover thẻ nhanh như mẫu.

## 2026-11-30 — Rà tiếp: trang chi tiết sản phẩm khớp số đo web mẫu + kiểm tra điện thoại
- Đo trang chi tiết web mẫu (1300px): thẻ trên bo 18px + bóng nhẹ không viền; cột 550/578, khoảng cách 24, đệm 24; ảnh chính 524x524; ảnh nhỏ 64px khoảng 8; 3 ô 178x177; nút Gọi/Zalo 271x40 bo 10 (Zalo màu xanh dương #0068ff); H1 30,4px/800; tag 12px; huy hiệu 12px (cao 26); biểu mẫu đệm 20, bo 10, ô nhập cao 44, nút vàng cao 48, tiêu đề 18px/800. Đã áp đúng: ảnh chính 524, cột 549,5/578,5, ô nhập 536x44, nút 536x48, H1 30,4px.
- Điện thoại: container đệm 16px, lưới sản phẩm 2 cột (như mẫu), 3 ô thông tin cỡ nhỏ lại, bỏ chữ "biểu mẫu bên cạnh" (mobile form nằm dưới) → "biểu mẫu nhận tư vấn". Đo tự động lại 6 trang: không tràn ngang, không ảnh lỗi; chỉ còn chữ 11,2–12px ở thẻ sản phẩm (giống mẫu) và vài báo động giả do nền gradient.
- Không chạy lại gen.py/gen2.py sau bước này (sẽ ghi đè các chỉnh tay); sửa trực tiếp file HTML/CSS.

## 2026-11-30 — Banner Trà thảo mộc
- Anh Minh gửi banner vuông "Trà thảo mộc" → làm ảnh chính của sản phẩm (thẻ trang chủ/Sản phẩm/mục "Sản phẩm khác" và ảnh đầu trang chi tiết). Ảnh chụp cũ giữ làm ảnh nhỏ thứ 4.
- Quy cách: nhãn hộp trên ảnh ghi 90 g (3,0 g × 30 gói) → cập nhật "Hộp 30 gói × 3 g (90 g)" (chưa đối chiếu với bao bì thật).
- Banner có 3 câu quảng cáo ("Hỗ trợ thanh lọc cơ thể tự nhiên", "Giúp nhẹ bụng, dễ chịu hơn", "Không chất bảo quản") — nên rà theo R-005 và đối chiếu thành phần thật trước khi dùng công khai.

## 2026-11-30 — Siết nhịp dàn trang (anh Minh: "bố cục đang bị thừa", gửi ảnh chụp trình duyệt thật)
- Nguyên nhân: mỗi khối có đệm 56px trên + 56px dưới → khoảng cách giữa các khối ~112–170px; hero cao 558px; lưới 4 cột chỉ có 3 thẻ để trống 1/4 bên phải.
- Đo web mẫu (trang chủ 1300px): các khối cách nhau 16px rồi 28px; hero 439px; khối sản phẩm 400px; dải niềm tin 107px.
- Đã sửa: đệm khối 14px (khoảng cách ≈28px như mẫu), hero giảm từ 558px còn khoảng 460px (ảnh Trà Giang khung vuông), dải CTA 40px, lưới sản phẩm tự giãn đủ hàng khi chỉ có 3 thẻ (thẻ ~377px thay vì 280px). Trang chủ cao 4121px (trước 4640px). Hero + 4 thẻ niềm tin giờ nằm trọn trong màn hình đầu.
- Đánh đổi: thẻ sản phẩm rộng hơn mẫu (377 so với 280) khi có ít sản phẩm; khi thêm sản phẩm thứ 4 trở đi sẽ về 4 cột đúng cỡ mẫu.

- 2026-11-30: Banner Trà thảo mộc đổi sang tên file mới tra-thao-moc-banner.jpg (tên cũ tra-thao-moc-1.jpg bị trình duyệt anh giữ bản cache nên không thấy ảnh mới). Quy ước: khi thay ảnh, đổi tên file hoặc thêm ?v=.

## 2026-11-30 — Bỏ cách nói "theo nhãn" (giọng Trà Giang)
- Anh Minh: mọi nội dung chia sẻ trên web xuất phát từ lời của Nguyễn Trà Giang nên không viết "theo nhãn / trên nhãn / ghi lại từ nhãn" (nghe như người ngoài trích dẫn, thiếu chắc chắn). Đã bỏ ở 7 trang: trang chủ, Sản phẩm, 3 trang chi tiết, Thông tin chất lượng. Đã bỏ luôn ghi chú nội bộ "dòng cảnh báo trên nhãn đang mờ" khỏi trang công khai (vẫn cần đối chiếu bao bì thật trước khi công bố).
- Quy ước viết: nói thẳng bằng giọng Trà Giang ("Thành phần gồm…", "Anh chị hòa tan 1 gói…"), không dẫn nguồn kiểu "theo…".

## 2026-11-30 — Viết lại theo hướng lợi ích khách hàng + khớp cỡ chữ/bố cục trang chủ với web mẫu
- Yêu cầu anh Minh: câu chữ tập trung vào lợi ích của khách; câu nào không có lợi ích thì bỏ; để ý cỡ chữ và bố cục theo web mẫu.
- Đo web mẫu: hero là thẻ trắng bo 18px cao 439px, H1 35,2px/800, lead 16px, nút cao 50px chữ 15,2px bo 10px; dải niềm tin 4 ô 291x107, khoảng cách 12px, icon 40px bo 10, tiêu đề 14px/700, mô tả 12px; mỗi khối nội dung là thẻ có thanh tiêu đề 18px. Đã áp: hero 1200x456, H1 35,2px, ô niềm tin 291x111, icon 40, chữ 14/12px, nút 50px; các khối trang chủ (sản phẩm, giới thiệu, kiến thức, khách hàng) dùng chung khung thanh tiêu đề.
- Viết lại nội dung trang chủ theo lợi ích: hero ("tư vấn riêng, giải thích dễ hiểu để anh chị chọn đúng và yên tâm"), 4 ô ("Thông tin rõ ràng", "Tư vấn riêng cho anh chị", "Dễ hiểu, dễ chọn", "Được đồng hành lâu dài"), dải CTA. Bỏ các câu không có lợi ích: dòng "Nguồn: kênh YouTube…", "Còn nhiều chủ đề nữa sẽ được cập nhật", đoạn nguồn playlist ở trang Câu chuyện khách hàng, ghi chú nội bộ ở trang Giới thiệu (có nhắc tên anh Minh) — giữ lại đúng một câu lưu ý "Số liệu người theo dõi do thương hiệu tự công bố".
- Còn lại cần xử lý trước khi công khai: banner "DEMO/cần rà soát" ở 6 trang chính sách, trang qua-tang.html và blog/bai-viet-demo-1.html (không còn trong menu/liên kết).

- 2026-11-30: Banner JUMSTART anh Minh gửi → jumstart-banner.jpg (ảnh chính ở thẻ và trang chi tiết; ảnh chụp cũ giữ làm ảnh nhỏ). Quy cách theo hộp: 30 gói × 10 ml (300 ml). Banner có câu 'Thảo mộc thiên nhiên, an toàn' và 'Hỗ trợ cân bằng từ bên trong' — nên rà theo R-005 trước khi công khai.

- 2026-11-30: Sửa khối 'Sản phẩm khác' ở trang chi tiết: lưới 4/3/2 cột đúng cỡ thẻ mẫu, thẻ xếp sát từ trái (trước giãn ra 2 bên, cách nhau rất xa); chặn kiểu chữ chung của khối nội dung làm thẻ phình (tiêu đề 14px, dòng 1,375, giá 16px, nút 12px cao 32px). Thẻ ra 274x467 (mẫu 280x463).

## 2026-12-01 — Làm lại trang "Nguyễn Trà Giang là ai" theo trang "Về Phan Hồng Sơn" (web mẫu)
- Phân tích trang mẫu (1300px): breadcrumb "← Về trang chủ / tên" (cao 37px); mỗi khối là thẻ trắng bo 10px, thanh tiêu đề 62px (ô vuông xanh #2e7d4f bo 10px có khiên trắng + tiêu đề 18px/800), viền dưới xanh 2px, thân đệm 20px; khối "Tóm tắt nhanh" (đệm 16, nền xanh nhạt, viền trái xanh 4px, chữ 16/24) + dòng ngày cập nhật 14px; khối "Câu chuyện" lưới 2 cột 397,6/738,4 (ảnh bo 14px bên trái, chữ 15,2px/26,6px bên phải, đoạn nhấn có nền xanh nhạt + viền trái vàng); các phần sau là thẻ trắng không thanh tiêu đề (tiêu đề 20px/800, đệm 20, bóng nhẹ, cách nhau 28px); dải CTA gradient xanh (đệm 24, bo 10, nút vàng 183x47); câu hỏi/bằng cấp dạng lưới.
- Đã áp dụng đúng số đo cho gioi-thieu.html: thanh tiêu đề 63px, lưới 396,9/737,1, chữ 15,2/26,6, tiêu đề phần 20px/800, CTA 95px, nút 47px; 8 thẻ nội dung + dải CTA + khối "Vì sao anh chị có thể yên tâm". Biểu tượng tiêu đề dùng SVG khiên trắng trên ô xanh (đổi luôn ở trang chủ, Sản phẩm, trang chi tiết).
- NỘI DUNG GIỮ NGUYÊN VĂN: 19 đoạn bài gốc (đã đối chiếu tự động: không thiếu đoạn nào), chỉ đổi cách trình bày; đoạn thứ 2 hiển thị trong khung nhấn. Phần mới (không phải bài gốc): hộp "Tóm tắt nhanh" (tóm từ chính bài), CTA, 3 ô "yên tâm" (viết theo hướng lợi ích).
- Ảnh: chân dung (khung trái), ảnh quán cà phê bản cắt 4:3 (giữa bài). Đã bỏ ảnh/khối cũ (thẻ "Vì sao nên tin tưởng" có câu "khi có dữ liệu thật").

## 2026-12-01 — Làm lại bố cục trang "Câu chuyện khách hàng" (anh Minh gửi ảnh chụp: 2 nhóm cuối bị xếp 2 cột, thẻ to nhỏ không đều)
- Lỗi: nhóm "Nội tiết & kinh nguyệt" và "Tuổi teen" dùng lưới 2 cột (thẻ rộng ~410px) trong khi nhóm khác 3 cột (thẻ ~310px) → kích thước thẻ lệch nhau, nhóm 1 video nằm lẻ một bên.
- Đo thẻ video của web mẫu (mục "Khách hàng nói gì khi dùng sản phẩm"): lưới 3 cột khoảng cách 14px; thẻ viền 1px #e2e9e4 bo 10px, ảnh 16:9 nền #0f3a26, chữ đệm 11/13px, tiêu đề 15,68px/800 #173f2c, thời lượng 12px/700 (nền đen 72%, bo 6px), nút phát tròn 58px nền xanh đậm 82%, hover nâng 2px + viền xanh.
- Đã làm: mọi nhóm dùng chung một lưới (3 cột ≥900px, 2 cột ≥560px, 1 cột điện thoại), thẻ đúng số đo trên (áp luôn cho thẻ video ở trang chủ); trang thành một khối có thanh tiêu đề như trang Giới thiệu; hộp lưu ý nền xanh nhạt; chip lọc theo nhóm có số lượng (Tất cả 47 / 41 / 3 / 2 / 1) hoạt động thật; dải CTA Zalo cuối trang. Giữ nguyên 47 video và nút "Xem thêm video" của nhóm đầu.
- Lưu ý còn lại: tiêu đề video có cụm "hết gan nhiễm mỡ", "kinh nguyệt đều hơn", và video của một bé 15 tuổi ("giảm 6kg mỡ") — nên rà theo R-005 và cân nhắc việc dùng hình ảnh trẻ vị thành niên.

## 2026-12-01 — Hero trang chủ theo mẫu anh Minh gửi
- Anh Minh gửi ảnh mẫu hero + ảnh chân dung áo sơ mi xanh sọc (hero-ao-xanh-soc.jpg) thay ảnh cũ. Nội dung theo đúng mẫu: nhãn "NUTRITION COACH" (bỏ "Dược sĩ"); H1 "Đồng hành cùng Nguyễn Trà Giang – Chọn đúng sản phẩm, an tâm sử dụng"; câu dẫn "Tại đây, anh chị sẽ dễ dàng tìm hiểu…"; 4 ý có dấu tích (Thông tin minh bạch / Tư vấn 1:1 / Đồng hành sát sao / Người thật, việc thật); nút vàng "Nhận tư vấn 1-1 cùng Trà Giang" + nút "Xem sản phẩm"; 2 thẻ nổi (Hotline 0938.543.222, Tư vấn 1-1 – Giải đáp mọi băn khoăn). Hero cao 489px.
- Chú ý: 4 ô "niềm tin" ngay dưới hero nay lặp ý với 4 ý trong hero ("Thông tin rõ ràng", "Tư vấn riêng", …) — cân nhắc bỏ/đổi để tránh thừa. Câu "công dụng" trong ý đầu là nguyên văn mẫu của anh Minh (cần phù hợp R-005 khi nói về TPBVSK).

- 2026-12-01: Thumbnail bài chất xơ thay bằng banner anh Minh gửi (chat-xo-thumbnail-banner.jpg) ở Cẩm nang, trang chủ, mục bài liên quan; ảnh đại diện bài viết giữ tỉ lệ 1,9:1 (trước đó cố định cao 190px làm cắt chữ trên điện thoại). Tiêu đề trên banner: 'Bí Quyết Bổ Sung Chất Xơ Hỗ Trợ Giảm Cân Lành Mạnh Cho Người Bận Rộn: Thói Quen 30 Giây Mỗi Sáng' — tiêu đề bài trong web hiện là 'Bí quyết bổ sung chất xơ cho người bận rộn: thói quen 30 giây mỗi sáng' (chưa đổi).

- 2026-12-01: Lưới video khách hàng đổi từ 3 sang 4 thẻ mỗi hàng ở màn hình rộng (≥1100px), đúng web mẫu (thẻ ~279px, mẫu ~290px). Áp dụng trang Câu chuyện khách hàng và 3 video ở trang chủ.

- 2026-12-01: Trang Liên hệ làm lại theo mẫu anh Minh: ảnh KOL (kol-lien-he.jpg) bên trái; tiêu đề 'Anh chị còn băn khoăn điều gì về sản phẩm?'; 4 điểm có icon (giải đáp, hướng dẫn, hỗ trợ chọn, giải đáp thắc mắc); form có ô họ tên, SĐT/Zalo, chọn nội dung, nút 'Để Trà Giang tư vấn cho tôi'; cột phải 3 bước tư vấn + 4 kênh liên hệ (gọi, Zalo, Messenger, YouTube). Biểu mẫu vẫn chưa nối nơi lưu dữ liệu.

- 2026-12-01: Cân đối lại trang Liên hệ: máy tính — ảnh KOL 372x360 thẳng hàng khối chữ, 2 cột dưới (form / bước tư vấn + kênh liên hệ) cao bằng nhau 538px; máy tính bảng (768px) và điện thoại xếp 1 cột, ảnh ngang 4:3, 4 điểm hỗ trợ xếp 4 cột / 2x2; sửa lỗi form tràn lề phải trên điện thoại (cột lưới thiếu min-width:0).

- 2026-12-01: Liên hệ — (1) bỏ ô 'Website' lộ ra trong biểu mẫu (là ô bẫy chống spam, CSS ẩn chỉ áp trong .pd-form; nay ẩn toàn site bằng .hp); (2) cân chiều cao: ảnh KOL 340x360 = khối chữ 360, form = cột phải 536; (3) phong cách sang trọng: đường viền vàng quanh ảnh, gạch vàng dưới tiêu đề, viền vàng mảnh trên thẻ form/bước, nút xanh đậm viền vàng, hero nền ngà + ánh vàng/xanh nhạt.

## 2026-12-02 — Đổi link Zalo
- Theo yêu cầu anh Minh: mọi nút Zalo trong site/ (HTML + content/blog/*.md) trỏ về https://zalo.me/0373633811 (thay link cũ). Anh Minh duyệt đưa lên web: commit + push main.
