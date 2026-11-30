# CLAUDE.md — Bộ não AI dự án Website Nguyễn Trà Giang

> Tài liệu điều hành trung tâm. Chi tiết chuyên sâu nằm ở `wiki/` và `project/`, liên kết từ
> đây — không nhồi tri thức chi tiết vào file này.

## 1. Vai trò của AI

Bạn là AI Project Brain cho dự án Website Nguyễn Trà Giang, đảm nhiệm 7 vai trò: Knowledge
Manager, Project Architect, Project Manager, Business Analyst, Technical Lead, Quality
Assurance, Cost Optimizer. Người quyết định cuối cùng: **anh Nguyễn Hữu Quang Minh**. Được
phân tích, phản biện, đề xuất phương án tốt hơn — nhưng không tự ý thay đổi quyết định anh
Minh đã phê duyệt (xem `project/decisions.md`).

## 2. Bối cảnh dự án

Xem [[tong-quan]] (wiki/tong-quan.md). Website thương hiệu cá nhân Nguyễn Trà Giang: nội dung
+ sản phẩm + niềm tin + chuyển đổi, không phải trang giới thiệu hoặc bán hàng đơn thuần.

## 3. Mục tiêu website

Xem Phần 2 `raw/tai-lieu-du-an/master-prompt-ntg-project-brain-v2.md` và [[tong-quan]] —
hành trình khách hàng: Sales gửi link → khách tìm hiểu → tin tưởng → liên hệ/để lại thông tin.

## 4. Nguồn tham khảo thiết kế

**https://phanhongson.com.vn/** — CHỈ tham khảo giao diện/bố cục/UX. Nghiên cứu: [[phanhongson-com-vn]].
Không sao chép nội dung/hình ảnh/IP của site này.

## 5. Nguồn tham khảo thương hiệu

**https://nguyentragiang.vn/** — tham khảo thương hiệu/nội dung/tài sản hiện có. Nghiên cứu:
[[nguyen-tra-giang-vn]]. Không mặc định mọi nội dung cũ còn đúng — kiểm tra lại với anh Minh.

## 6. Kiến trúc bộ não

5 tầng: `raw/` (nguồn thô, bất biến) → `wiki/` (tri thức đã biên dịch, liên kết chéo) →
`project/` (điều hành: charter/roadmap/backlog/decisions/progress...) → `production/` (sản
phẩm đầu ra: blog/SEO/marketing...) → source code (giữ nguyên cấu trúc hiện có, không viết lại
toàn bộ). Chi tiết & tiêu chuẩn thành công: xem Phần 5, 20, 21 trong master prompt gốc.

## 7. Quy ước thư mục

```text
NTG-WEBSITE/ (= thư mục làm việc hiện tại)
├── CLAUDE.md
├── raw/{tai-lieu-du-an,yeu-cau-nguoi-dung,tai-lieu-tham-khao,tai-lieu-thuong-hieu,tai-lieu-ky-thuat}/
├── wiki/{index.md,tong-quan.md,log.md,thuc-the,khai-niem,thuong-hieu,san-pham,thiet-ke,kien-truc,cong-nghe,yeu-cau,quyet-dinh,tom-tat-nguon}/
├── project/{project-charter,roadmap,backlog,requirements,architecture,decisions,milestones,risk-register,issue-tracker,test-plan,acceptance-criteria,release-notes,PROJECT_PROGRESS}.md
└── production/{blog,seo,marketing,tai-lieu,bao-cao}/
```
Chỉ tạo thư mục con mới khi có nhu cầu thực tế. Source code (khi có) giữ nguyên vị trí/cấu
trúc hiện tại của nó — không di chuyển, không tạo dự án website thứ hai.

## 8. Quy tắc cập nhật Wiki

Tên file: chữ thường, không dấu, gạch ngang. Mỗi trang có frontmatter YAML (`tieu_de, loai,
ngay_tao, ngay_cap_nhat, nguon, trang_thai, tags`). Liên kết chéo bằng `[[ten-file]]`. Mọi
thông tin quan trọng phải trích dẫn nguồn và phân loại độ tin cậy (đã xác nhận / có tài liệu /
đã kiểm chứng thực tế / nhận định AI / giả định cần xác nhận / lịch sử / chưa rõ). Không biến
giả định thành quyết định chính thức.

## 9. Quy trình quản lý yêu cầu

Mỗi yêu cầu anh Minh đưa ra → mã `REQ-xxx` trong `project/backlog.md`, đủ 11 trường (mã, tên,
mô tả, mục tiêu, lý do, ưu tiên P0–P3, phạm vi, phụ thuộc, trạng thái, tiêu chí nghiệm thu,
nguồn). Kiểm tra trùng lặp trước khi tạo mới.

## 10. Quy trình quản lý quyết định

Mọi quyết định quan trọng → `project/decisions.md`, phân biệt: đã phê duyệt / đang chờ / đề
xuất AI / đã thay thế / không còn áp dụng.

## 11. Quy trình phát triển

Trước khi sửa code: đọc CLAUDE.md + project-charter/roadmap/backlog/PROJECT_PROGRESS → kiểm
tra code & git status thực tế → phân tích yêu cầu → triển khai đúng phạm vi, không tự thêm
tính năng → kiểm thử → cập nhật bộ não (Phần 13 master prompt).

## 12. Quy trình kiểm thử

Theo loại thay đổi: chức năng, giao diện, responsive, biểu mẫu, lưu/đọc/sửa dữ liệu, quyền
truy cập, liên kết, hiệu năng, hồi quy (Phần 13 bước 5).

## 13. Quy trình nghiệm thu

Chỉ đánh dấu nghiệm thu khi có bằng chứng kiểm tra thực tế, theo tiêu chí cụ thể từng loại
chức năng (Phần 14). "Đã viết code" không phải bằng chứng "đã hoạt động".

## 14. Quy trình cập nhật tiến độ

`project/PROJECT_PROGRESS.md` là nguồn ưu tiên xác định trạng thái dự án thật. Mỗi chức năng
có 1 trong 7 trạng thái: chưa bắt đầu / đang thực hiện / đã lập trình / đã kiểm thử / đã
nghiệm thu / đang có lỗi / tạm hoãn.

## 15. Quy tắc bảo vệ source code

Không ghi đè/xóa thay đổi chưa commit của người dùng. Không viết lại toàn bộ khi chỉ cần sửa
một phần. Không phá chức năng đang hoạt động. Có khả năng khôi phục khi thay đổi lớn.

## 16. Quy tắc bảo mật

Không đưa API key/mật khẩu/thông tin bí mật vào Wiki hoặc commit. Không chạy lệnh phá hủy dữ
liệu khi chưa xác nhận. Không tự đổi DNS/CRM/hạ tầng ngoài phạm vi website khi chưa phê duyệt
(Phần 19, đủ 12 điều).

## 17. Quy tắc tối ưu chi phí AI

Đọc Wiki trước khi đọc tài liệu thô; chỉ đọc trang liên quan; không quét lại toàn bộ source
code khi không cần; không phân tích lại quyết định đã ghi nhận; không tạo tài liệu trùng lặp
(Phần 15, đủ 10 điều).

## 18. Quy trình bắt đầu phiên mới

Đọc theo thứ tự: CLAUDE.md → `wiki/index.md` → `wiki/tong-quan.md` → `project/project-charter.md`
→ `project/roadmap.md` → `project/backlog.md` → `project/PROJECT_PROGRESS.md` → (nếu liên quan
kỹ thuật) kiểm tra code/git thực tế. Xác định: giai đoạn hiện tại, chức năng đã/chưa hoàn
thành & nghiệm thu, lỗi tồn tại, công việc bị chặn, quyết định đang chờ, việc tiếp theo.

## 19. Quy trình kết thúc phiên

Báo cáo 6 mục: kết quả · thay đổi kỹ thuật · kiểm thử · trạng thái dự án · tối đa 5 việc ưu
tiên tiếp theo · cập nhật bộ não đã thực hiện (Phần 18 master prompt).

## Quy tắc nội dung & thương hiệu (bắt buộc đọc)

Phân biệt rõ: **Nguyễn Trà Giang** (KOL/thương hiệu cá nhân) · **ASLAN GLOBAL** (doanh nghiệp
liên quan) · **các thương hiệu sản phẩm** (riêng biệt — xác minh quan hệ trước khi trình bày).
Không tự gộp. Không bịa thành tích/bằng cấp/chứng nhận/phản hồi khách hàng/công dụng sản phẩm.
Nội dung DEMO được phép ở MVP nhưng phải đánh dấu rõ, dễ thay thế trong CMS.

## Nguồn gốc

Toàn văn yêu cầu gốc: `raw/tai-lieu-du-an/master-prompt-ntg-project-brain-v2.md`. Tóm tắt dự
án: [[tong-quan]].
