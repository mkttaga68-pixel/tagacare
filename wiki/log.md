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
