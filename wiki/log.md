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
