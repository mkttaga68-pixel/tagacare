# Triển khai Worker (Meta CAPI, TikTok Events API, đọc GA4) — DEC-013

Worker = máy chủ nhỏ miễn phí của Cloudflare, giữ các mã bí mật. Website vẫn là web tĩnh; Lead vẫn vào Google Sheet qua Apps Script.

## A. Chuẩn bị (anh làm, 1 lần)
1. Tạo tài khoản miễn phí tại cloudflare.com.
2. **Meta:** Events Manager → chọn Pixel → Cài đặt → *Conversions API* → **Tạo mã truy cập** → copy (đây là `META_ACCESS_TOKEN`). Ghi lại Pixel ID.
3. **TikTok:** Events Manager → chọn Pixel → Cài đặt → *Events API* → **Tạo Access Token** → copy (`TIKTOK_ACCESS_TOKEN`). Ghi lại Pixel Code.
4. **GA4 (để Dashboard hiện số truy cập):**
   - Google Cloud Console → tạo dự án → bật **Google Analytics Data API** → IAM → Tài khoản dịch vụ → tạo → tạo **khóa JSON** (tải file).
   - GA4 → Quản trị → Quản lý quyền truy cập property → thêm email của tài khoản dịch vụ (dạng `...@....iam.gserviceaccount.com`) với quyền **Người xem**.
   - Ghi lại **Property ID** (số, ở Quản trị → Chi tiết property).
5. Chọn một chuỗi bí mật dài làm `ADMIN_KEY` (nên dùng cùng giá trị với ADMIN_KEY của Apps Script).

## B. Triển khai (em hướng dẫn từng lệnh hoặc anh gửi quyền để em làm)
Mở Terminal trong thư mục `integrations/cloudflare-worker`:
```bash
npx wrangler login
```
Sửa `wrangler.toml`: `ALLOWED_ORIGINS` (tên miền thật của website), `META_PIXEL_ID`, `TIKTOK_PIXEL_CODE`, `GA4_PROPERTY_ID`. Rồi đặt bí mật (mỗi lệnh sẽ hỏi giá trị):
```bash
npx wrangler secret put ADMIN_KEY
npx wrangler secret put META_ACCESS_TOKEN
npx wrangler secret put TIKTOK_ACCESS_TOKEN
npx wrangler secret put GA_SERVICE_ACCOUNT
```
(`GA_SERVICE_ACCOUNT`: dán nguyên nội dung file JSON khóa.) Tùy chọn nhật ký: `npx wrangler kv namespace create LOG`, điền id vào `wrangler.toml`. Triển khai:
```bash
npx wrangler deploy
```
Kết quả có địa chỉ dạng `https://ntg-tracking.<tên>.workers.dev`.

## C. Nối với website
- CMS → Cài đặt → **Tracking & Marketing** → dán địa chỉ vào "Máy chủ Cloudflare Worker" (và điền Meta Pixel ID, TikTok Pixel ID ở các ô trên). Công bố.
- Kiểm tra: mở `<địa chỉ Worker>/api/health` (phải thấy `"meta":true,"tiktok":true,"ga4":true`).
- Thử sự kiện: đặt tạm `META_TEST_EVENT_CODE` / `TIKTOK_TEST_EVENT_CODE` (lấy ở tab "Test events" của Events Manager) rồi xem sự kiện đến; xong thì xóa.

## D. Cách hoạt động / lưu ý
- Chỉ gửi khi khách đã bấm **Đồng ý** (Marketing). Worker từ chối nếu thiếu cờ đồng ý.
- Sự kiện gửi lên máy chủ: page_view (chỉ Meta), view_item, search, generate_lead, click_zalo/messenger/hotline. **Không** có họ tên/SĐT; chỉ có IP, trình duyệt, mã sự kiện, trang, cookie `_fbp/_fbc/_ttp` nếu có.
- **Khử trùng:** Pixel trình duyệt và Worker dùng chung `event_id`. Nếu dùng GTM, thẻ Meta/TikTok trong GTM phải lấy `event_id` từ dataLayer (biến `event_id`) thì mới khử trùng được.
- Dashboard Marketing đọc `<Worker>/api/ga4` với `ADMIN_KEY`; GA4 có thể chậm 24–48 giờ với dữ liệu mới.
