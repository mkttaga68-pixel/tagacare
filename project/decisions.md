# Decisions — Quyết định dự án

Mỗi quyết định: mã, ngày, nội dung, lý do, phương án xem xét, phương án chọn, tác động, người
phê duyệt, trạng thái (đã phê duyệt / đang chờ / đề xuất AI / đã thay thế / không còn áp
dụng).

## DEC-001 — Thiết lập bộ não theo kiến trúc 5 tầng (raw/wiki/project/production/source)
- Ngày: 2026-11-30. Nội dung: tổ chức toàn bộ tri thức & điều hành dự án trong thư mục làm
  việc hiện tại theo cấu trúc master prompt quy định.
- Lý do: yêu cầu trực tiếp, rõ ràng của anh Minh trong master prompt.
- Người phê duyệt: anh Nguyễn Hữu Quang Minh (qua chỉ thị trực tiếp).
- Trạng thái: **đã phê duyệt** (chỉ thị gốc).

## DEC-002 — Chia roadmap thành 5 giai đoạn như master prompt quy định (không đổi)
- Ngày: 2026-11-30. Lý do: giữ đúng chỉ định gốc; AI chưa có đủ dữ liệu để đề xuất cách chia
  khác tốt hơn.
- Trạng thái: **đã phê duyệt** (chỉ thị gốc).

## DEC-003 (đề xuất AI) — Backlog MVP khởi điểm (REQ-001 → REQ-010)
- Ngày: 2026-11-30. Nội dung: danh sách 10 yêu cầu MVP trong `backlog.md`.
- Lý do: suy ra từ Phần 4 master prompt + nghiên cứu 2 site tham khảo.
- Trạng thái: **đã phê duyệt** (anh Minh: "Duyệt, bắt đầu MVP", 2026-11-30). Vẫn có thể điều
  chỉnh nếu phát hiện thiếu/sai khi triển khai thực tế.

## DEC-004 — Công nghệ/stack kỹ thuật cho MVP: static HTML/CSS/JS (không cần server/DB)
- Ngày: 2026-11-30. Nội dung: xây MVP bằng HTML/CSS thuần + Tailwind CDN + JS thuần, không
  framework, không build step, không backend. Dữ liệu bài viết/sản phẩm demo lưu dạng file
  JSON riêng trong `site/content/` để dễ migrate sang CMS thật ở Giai đoạn 2.
- Lý do: (1) anh Minh đã duyệt "bắt đầu MVP" nhưng chưa xác nhận có source code cũ ở đâu khác
  hay không, và môi trường làm việc hiện tại không có PHP/MySQL (không cài được WordPress —
  dù site cũ nguyentragiang.vn có dấu hiệu dùng WordPress/WooCommerce/Elementor); (2) nguyên
  tắc "không bắt buộc hosting/VPS để hoàn thành MVP" + "ưu tiên vận hành sớm"; (3) HTML tĩnh
  xem được ngay trong trình duyệt, không cần hạ tầng, và có thể deploy lên bất kỳ hosting nào
  sau này mà không viết lại — thỏa nguyên tắc kiến trúc trong `architecture.md`.
- Phương án đã xem xét: (a) WordPress (giống site cũ, lợi cho Giai đoạn 2 nhưng cần PHP/MySQL
  — môi trường hiện tại không có); (b) Next.js/React (mạnh nhưng dư thừa cho MVP tĩnh, cần
  build step); (c) **HTML/CSS/JS tĩnh (đã chọn)**.
- Tác động: khi vào Giai đoạn 2 (CMS), cần chọn CMS thật (WordPress, hoặc headless CMS) và
  migrate nội dung từ `site/content/*.json` — không phải viết lại giao diện vì HTML/CSS giữ
  nguyên được.
- Người phê duyệt: đề xuất AI, được anh Minh chấp thuận gián tiếp qua lệnh "Duyệt, bắt đầu
  MVP" (2026-11-30) sau khi đã được trình bày là việc cần quyết (mục 13 báo cáo Giai đoạn F).
- Trạng thái: **đã phê duyệt** (có thể xem lại nếu anh Minh muốn đổi hướng công nghệ).

## DEC-005 — Không giữ lại công cụ tương tác (BMI, sàng lọc bệnh) và tài khoản người dùng
từ site cũ
- Ngày: 2026-11-30. Nội dung: KHÔNG đưa công cụ tương tác (BMI, sàng lọc đái tháo đường,
  đánh giá nguy cơ tim mạch) và hệ thống tài khoản người dùng từ nguyentragiang.vn vào
  website mới, ở bất kỳ giai đoạn nào.
- Lý do: anh Minh quyết định tập trung nguồn lực cho nội dung/sản phẩm/chuyển đổi thay vì
  xây lại các công cụ tương tác này.
- Người phê duyệt: anh Nguyễn Hữu Quang Minh.
- Trạng thái: **đã phê duyệt**. Tác động: gỡ ghi chú "P2 chờ quyết" cuối `backlog.md`;
  không tạo REQ cho hạng mục này.

## DEC-008 — Màu chủ đạo chốt theo thương hiệu thật: xanh lá đậm (không phải cam đất)
- Ngày: 2026-11-30. Nội dung: thay `--color-primary` từ cam đất `#c8793a` (placeholder tạm)
  sang xanh lá đậm `#174C37` + phụ `#7BA68B`, khớp màu đã ghi sẵn trong CLAUDE.md mục 3.2 VÀ
  khớp màu thật đo được trực tiếp trên nguyentragiang.vn (`rgb(0,101,46)` = `#00652E`, dùng
  nhất quán ở logo/header/icon). Đồng bộ luôn: nút, thẻ sản phẩm, disclaimer, footer (chuyển
  từ nền nâu-đen sang xanh lá đậm-đen).
- Lý do: anh Minh yêu cầu màu chủ đạo giống nguyentragiang.vn; xác minh thực tế qua browser +
  inspect CSS trước khi đổi (không đoán màu).
- Người phê duyệt: anh Nguyễn Hữu Quang Minh.
- Trạng thái: **đã phê duyệt**. Tác động: sửa `site/assets/css/style.css` (biến màu + các
  chỗ hard-code cam: gradient ảnh sản phẩm, hover outline, footer, disclaimer).

## DEC-007 — Gỡ "Quà tặng" khỏi menu; nội dung blog chỉ xoay quanh sản phẩm
- Ngày: 2026-11-30. Nội dung: (1) Gỡ mục "Quà tặng" khỏi menu điều hướng và footer trên toàn
  bộ site (REQ-005 tạm ẩn khỏi menu, file vẫn giữ nguyên). (2) Bài viết blog/cẩm nang **chỉ
  xoay quanh sản phẩm** (thành phần, công dụng, cách dùng, hỏi đáp sản phẩm) — KHÔNG làm nội
  dung chia sẻ kiến thức sức khỏe chung chung theo cấu trúc "Cẩm nang 10 chuyên đề bệnh" của
  site cũ.
- Lý do: anh Minh quyết định thu hẹp phạm vi nội dung MVP, tập trung vào sản phẩm.
- Người phê duyệt: anh Nguyễn Hữu Quang Minh.
- Trạng thái: **đã phê duyệt**. Tác động: cập nhật `backlog.md` REQ-003 (danh mục mới: Chất
  xơ, Trà detox, Nội tiết nữ, Combo sản phẩm, Dinh dưỡng & sức khỏe khác, Hỏi đáp sản phẩm)
  và REQ-005 (tạm ẩn); đã sửa `site/index.html`, `site/lien-he.html`, `site/blog/index.html`,
  `site/blog/bai-viet-demo-1.html` và gỡ link quà tặng khỏi toàn bộ trang liên quan.

## DEC-006 — Nguyễn Trà Giang KHÔNG liên quan ASLAN GLOBAL/"TAGA", cần tách bạch
- Ngày: 2026-11-30. Nội dung: thương hiệu cá nhân Nguyễn Trà Giang không liên quan trực
  tiếp đến ASLAN GLOBAL/nhóm "TAGA" (domain email liên hệ trên site cũ). Website mới
  **không nhắc đến** các tên này (không gộp chung, không dùng làm pháp nhân/đơn vị chịu
  trách nhiệm trên trang chính sách/chất lượng trừ khi anh Minh cung cấp pháp nhân khác).
- Người phê duyệt: anh Nguyễn Hữu Quang Minh.
- Trạng thái: **đã phê duyệt**. Tác động: R-004 (risk-register.md) coi là đã giảm thiểu;
  khi viết nội dung trang chính sách/liên hệ (REQ-008, REQ-009) cần hỏi anh Minh tên pháp
  nhân/đơn vị chịu trách nhiệm thật để thay cho placeholder, không dùng "ASLAN GLOBAL"/"TAGA".
  Đã rà soát thực tế và gỡ bỏ email `tagagroup@nguyentragiang.vn` khỏi footer
  `site/index.html` (domain chứa "taga") theo lựa chọn của anh Minh (2026-11-30) — hiện site
  chỉ còn Hotline/Zalo/Messenger làm kênh liên hệ hiển thị.

## DEC-009 — Website KHÔNG hiển thị xuất xứ, nguồn gốc, đơn vị chịu trách nhiệm, số tự công bố
- Ngày: 2026-12-01. Nội dung: anh Minh yêu cầu tuyệt đối không để các thông tin xuất xứ, nguồn
  gốc, đơn vị chịu trách nhiệm và số tự công bố lên website. Đã gỡ khỏi toàn bộ trang (trang
  chủ, danh sách và chi tiết sản phẩm, Thông tin chất lượng, các bài viết, footer).
- Người phê duyệt: anh Nguyễn Hữu Quang Minh. Trạng thái: **đã phê duyệt**.
- Hệ quả: vấn đề lệch giữa giấy tờ G-Fiber (G-Healthy Care, số 19/2025) và nhãn hộp (Natural
  Farm Organic, số 12/2026) không còn hiện trên web. Ảnh giấy tờ G-Fiber trên trang sản phẩm
  chỉ là ảnh nhỏ, không đọc được, không bấm/tải. Cần rà lại pháp lý quảng cáo thực phẩm nếu
  sau này triển khai thật (nhãn hộp vẫn phải ghi đầy đủ).

## DEC-010 — Giai đoạn 2: giữ web tĩnh + thêm Decap CMS (hướng B)
- Ngày: 2026-12-01. Nội dung: anh Minh chọn hướng B (giữ giao diện web tĩnh hiện có, thêm Decap CMS để sửa bài blog, sản phẩm, ảnh), không chuyển sang WordPress, không tự viết backend.
- Người phê duyệt: anh Nguyễn Hữu Quang Minh. Trạng thái: **đã phê duyệt**.
- Cách làm: nội dung nằm ở `site/content/` (blog: Markdown; sản phẩm: JSON). Decap CMS tại `site/admin/` sửa các file đó. Script `scripts/build.js` (Node, thư viện `marked`) ghi nội dung vào đúng vùng đánh dấu `<!--CMS:...-->` trong HTML hiện có, nên **giao diện và phần còn lại của trang không bị viết lại**.
- Thay đổi so với DEC-004: website nay CÓ bước dựng (`npm run build`) cho phần nội dung do CMS quản lý. Trang web chạy ra vẫn là HTML tĩnh thuần, không cần máy chủ.
- Giới hạn đã biết: (1) chạy cục bộ dùng `decap-server` (sửa trực tiếp file trong máy anh); (2) để nhiều người sửa trực tuyến cần repo GitHub (hiện chưa có remote) + hosting có đăng nhập (Netlify/Cloudflare Pages...), việc này CHƯA làm; (3) sản phẩm: giai đoạn đầu chỉ sửa được tên, nhãn, tóm tắt, giá, bộ ảnh; các mục chi tiết dài (thành phần, FAQ...) chưa đưa vào CMS.

## DEC-011 — Nhận Lead bằng Google Apps Script (không dùng Cloudflare/Database riêng)
- Ngày: 2026-12-01. Anh Minh chọn Google Apps Script để nhận Lead và ghi vào Google Sheet "DATA WEB tagacare.com" (ID `1FTUJL7jvGVZQ2zAWzDKJccaXGqDAV0Qd5ZKLk7zwMJI`). Trạng thái: **đã phê duyệt**.
- Hệ quả so với yêu cầu "lưu Database trước": Google Sheet là nơi lưu DUY NHẤT phía máy chủ. Bù lại: (1) chỉ báo khách "thành công" khi Apps Script xác nhận đã ghi; (2) khi lỗi, lead được giữ trong trình duyệt khách (localStorage) và tự gửi lại; (3) chống trùng theo Lead ID + SĐT/sản phẩm trong 2 phút; (4) tab "Nhật ký đồng bộ". Giới hạn: nếu khách đóng trình duyệt luôn khi đang lỗi thì lead đó mất; Sheet không có "hàng đợi" phía máy chủ.
- Hệ quả cho các giai đoạn sau: Meta Conversions API/TikTok Events API (server-side token) KHÔNG làm được an toàn chỉ bằng Apps Script công khai → cần Worker/Server riêng (sẽ hỏi lại khi tới Giai đoạn 4). Dashboard số liệu truy cập lấy từ GA4; Dashboard Lead đọc từ Sheet. Phân quyền theo vai trò/Audit Log chưa có (Decap chạy cục bộ).

## DEC-012 — Đo lường (Giai đoạn 2): nạp công cụ sau đồng ý, GTM ưu tiên, cấu hình trong CMS
- Ngày: 2026-12-01 (thực hiện theo master prompt anh Minh giao). Trạng thái: **đề xuất AI, đã triển khai theo yêu cầu "làm đi"** — cần anh xác nhận chính sách cookie/consent.
- Quy tắc: (1) mã GA4/GTM/Meta/TikTok/Clarity/Search Console nhập ở CMS "Cài đặt > Tracking & Marketing", không sửa code; (2) KHÔNG công cụ nào được tải trước khi khách bấm "Đồng ý" ở banner; từ chối = không phát gì; (3) nếu điền GTM thì website chỉ nạp GTM + đẩy sự kiện vào dataLayer, KHÔNG cài trực tiếp GA4/Pixel/Clarity (chống trùng); (4) mọi sự kiện đi qua một hàm duy nhất, kèm event_id, không có họ tên/SĐT; (5) `generate_lead` chỉ phát sau khi Google Sheet xác nhận đã lưu, event_id = Lead ID (sẵn để khử trùng với Conversions API sau này); (6) lưu UTM/nguồn trong localStorage để gắn vào Lead được coi là chức năng cần thiết của form (chưa qua consent) — cần anh/pháp chế xác nhận.
- Chưa làm: Conversions API/TikTok Events API (cần server giữ token), share_content (website chưa có nút chia sẻ), phân quyền/Audit Log.

## DEC-013 — Giai đoạn 4: Cloudflare Worker làm máy chủ nhỏ (CAPI, TikTok Events API, đọc GA4)
- Ngày: 2026-12-01. Anh Minh chọn Cloudflare Worker. Trạng thái: **đã phê duyệt hướng**; mã đã viết ở `integrations/cloudflare-worker/` nhưng CHƯA triển khai (cần tài khoản Cloudflare + mã Meta/TikTok/GA4 của anh).
- Phạm vi Worker: chỉ 3 việc (gửi sự kiện server-side, đọc GA4, nhật ký). Lead vẫn đi qua Apps Script (DEC-011) — không chuyển. Bí mật chỉ ở Cloudflare. Chưa có đăng nhập/phân quyền theo vai trò (chỉ ADMIN_KEY); có thể bổ sung Cloudflare Access sau khi website lên hosting.

## DEC-014 — Chặn truy cập công khai thư mục /admin/ bằng Cloudflare Pages Function (Basic Auth)
- Ngày: 2026-12-02. Bối cảnh: website đã lên hosting thật (`tagacare.com`, Cloudflare Pages). Phát hiện 3 trang `/admin/tong-quan.html`, `/admin/` (Decap CMS), `/admin/marketing.html` đang public, không đăng nhập — lộ ghi chú nội bộ (mâu thuẫn giấy tờ sản phẩm, việc chờ duyệt...). Anh Minh yêu cầu chặn trước các việc khác.
- Phương án chọn: thêm `site/functions/admin/_middleware.js` (Cloudflare Pages Function) chặn toàn bộ đường dẫn `/admin/*` bằng HTTP Basic Auth, đọc tên đăng nhập/mật khẩu từ biến môi trường `ADMIN_USER`/`ADMIN_PASS` đặt trong Cloudflare Pages (không ghi vào code/GitHub). Nếu CHƯA đặt 2 biến này, mặc định chặn luôn (trả lỗi 503) — an toàn hơn để hở.
- Vị trí thư mục `functions/` phải khớp Root directory của dự án Cloudflare Pages (ở đây là `site/`) mới được nhận; bản thử đặt ở gốc repo không có tác dụng, đã xoá.
- Trạng thái: **đề xuất AI, đã triển khai theo yêu cầu "Chặn admin trước", đã xác nhận bằng curl thật (503) trên tagacare.com**. Chưa kiểm thử được việc đăng nhập thành công (cần anh tự đặt `ADMIN_USER`/`ADMIN_PASS` trong Cloudflare Pages rồi thử) — xem `PROJECT_PROGRESS.md`.
- Hạn chế đã biết: Basic Auth là chặn tạm thời, không phải hệ thống phân quyền theo vai trò; mật khẩu dùng chung một cặp cho mọi người quản trị. Có thể nâng cấp lên Cloudflare Access (đăng nhập qua email/Google) sau nếu cần nhiều người, phân quyền riêng từng người.

## DEC-015 — Decap CMS sửa trực tiếp trên tagacare.com: đổi backend sang GitHub OAuth (bỏ proxy cục bộ)
- Ngày: 2026-12-02. Bối cảnh: CMS (DEC-010) chỉ sửa được khi anh Minh chạy `npm run dev` trên máy, mở `tagacare.com/admin/` trực tiếp báo lỗi "Failed to fetch" (máy chủ cục bộ `localhost:8081` từ chối yêu cầu từ domain khác — đã kiểm chứng bằng curl: 403). Anh Minh yêu cầu sửa được ngay trên `tagacare.com/admin/`, không cần bật máy ở nhà nữa.
- Phương án chọn: đổi `site/admin/config.yml` sang `backend: { name: github, repo: mkttaga68-pixel/tagacare, branch: main, base_url: https://tagacare.com, auth_endpoint: api/auth }`, bỏ `local_backend`/`proxy`. Thêm 2 Cloudflare Pages Function `site/functions/api/auth.js` (chuyển hướng sang trang xin quyền của GitHub) và `site/functions/api/callback.js` (đổi mã lấy access token, gửi về cho Decap qua `postMessage`, đúng giao thức `authorization:github:success:...`). Có thêm cookie `oauth_state` để chống giả mạo (CSRF) — bản gốc tham khảo (i40west/netlify-cms-cloudflare-pages, BSD-3-Clause) chưa có bước này.
- Cần 2 secret mới trong Cloudflare Pages: `GITHUB_CLIENT_ID`, `GITHUB_CLIENT_SECRET` (từ GitHub OAuth App) — khác với `ADMIN_USER`/`ADMIN_PASS` (DEC-014), vẫn giữ nguyên lớp Basic Auth đó cho `/admin/*`.
- Hệ quả: ai đăng nhập CMS giờ cần có quyền ghi vào repo GitHub `mkttaga68-pixel/tagacare` (không chỉ cần mật khẩu Basic Auth); mỗi lần lưu bài sẽ tạo 1 commit thật trên GitHub (nhánh `main`), Cloudflare Pages tự deploy lại — khác với trước đây (lưu thẳng vào file trên máy, phải tự `git commit`/`push`).
- Trạng thái: **đề xuất AI, đã triển khai theo yêu cầu của anh Minh**. Chưa kiểm thử đăng nhập/lưu bài thật (cần anh Minh tạo GitHub OAuth App + nhập 2 secret vào Cloudflare Pages trước) — xem hướng dẫn và kết quả kiểm thử trong `PROJECT_PROGRESS.md`.
- Hạn chế đã biết: mỗi lần CMS lưu là 1 commit trực tiếp lên `main` (không qua Pull Request, không ai soát lại trước khi lên web thật); chưa giới hạn được ai có quyền (bất kỳ ai đăng nhập GitHub có quyền ghi repo đều sửa được, không chỉ riêng anh Minh) — nếu cần, có thể giới hạn sau bằng cách chỉ thêm đúng tài khoản anh Minh làm collaborator của repo.
