// Kiểm thử logic Code.gs (chạy: node scripts/test/lead.test.js)
const assert = require("assert");
const { createRuntime } = require("./gas-mock.js");
let n = 0; const ok = (name, fn) => { fn(); n++; console.log("  ✓", name); };
const lead = (o = {}) => Object.assign({ lead_id: "L-20261201-abc123", ho_ten: "Nguyễn Thị A", so_dien_thoai: "0912 345 678", san_pham: "Trà thảo mộc", noi_dung: "Hỏi giá", trang_gui_form: "https://x/san-pham/a.html", nguon: "Facebook", utm_source: "facebook", utm_campaign: "thu", device: "mobile", landing_page: "https://x/", referrer: "", cach_lien_he: "zalo" }, o);

ok("tab trống: tạo tiêu đề 21 cột rồi ghi dòng 2", () => {
  const r = createRuntime(); const res = r.post(lead());
  assert.deepStrictEqual([res.ok, res.row], [true, 2]);
  const rows = r.sheets["Trang tính1"].rows;
  assert.strictEqual(rows[0].length, 21); assert.strictEqual(rows[0][0], "Lead ID");
  assert.strictEqual(rows[1][3], "0912345678"); assert.strictEqual(rows[1][16], "Thành công");
});
ok("tab ĐÃ có dữ liệu: không đụng tiêu đề/dữ liệu cũ, chỉ thêm cuối", () => {
  const old = [["Cột X", "Cột Y"], ["a", "b"]];
  const r = createRuntime({ preload: old.map((x) => x.slice()) }); r.post(lead());
  const rows = r.sheets["Trang tính1"].rows;
  assert.deepStrictEqual(rows[0], ["Cột X", "Cột Y"]); assert.deepStrictEqual(rows[1], ["a", "b"]); assert.strictEqual(rows.length, 3);
});
ok("gửi lại cùng Lead ID: không ghi trùng, vẫn báo ok", () => {
  const r = createRuntime(); r.post(lead()); const again = r.post(lead());
  assert.deepStrictEqual([again.ok, again.duplicate], [true, true]); assert.strictEqual(r.sheets["Trang tính1"].rows.length, 2);
});
ok("cùng SĐT + sản phẩm trong 2 phút (Lead ID khác): chặn trùng", () => {
  const r = createRuntime(); r.post(lead()); const d = r.post(lead({ lead_id: "L-20261201-zzz999" }));
  assert.strictEqual(d.duplicate, true); assert.strictEqual(r.sheets["Trang tính1"].rows.length, 2);
});
ok("cùng SĐT nhưng sản phẩm khác: vẫn ghi", () => {
  const r = createRuntime(); r.post(lead()); const d = r.post(lead({ lead_id: "L-20261201-zzz999", san_pham: "JUMSTART" }));
  assert.strictEqual(d.row, 3);
});
ok("SĐT +84 được chuẩn hoá về 0…", () => {
  const r = createRuntime(); r.post(lead({ so_dien_thoai: "+84 912.345.678" }));
  assert.strictEqual(r.sheets["Trang tính1"].rows[1][3], "0912345678");
});
ok("từ chối: thiếu tên / SĐT sai / Lead ID sai", () => {
  const r = createRuntime();
  assert.strictEqual(r.post(lead({ ho_ten: " " })).field, "ho_ten");
  assert.strictEqual(r.post(lead({ so_dien_thoai: "123" })).field, "so_dien_thoai");
  assert.strictEqual(r.post(lead({ lead_id: "x" })).field, "lead_id");
  assert.strictEqual(r.post("không phải json").ok, false);
  assert.strictEqual((r.sheets["Trang tính1"].rows || []).length, 0);
});
ok("bẫy spam (honeypot): trả ok nhưng KHÔNG ghi", () => {
  const r = createRuntime(); const d = r.post(lead({ website: "http://spam" }));
  assert.deepStrictEqual([d.ok, d.spam], [true, true]); assert.strictEqual((r.sheets["Trang tính1"].rows || []).length, 0);
});
ok("chặn công thức Sheets (=HYPERLINK…) trong dữ liệu khách", () => {
  const r = createRuntime(); r.post(lead({ noi_dung: '=HYPERLINK("http://x","bấm")' }));
  assert.ok(r.sheets["Trang tính1"].rows[1][5].startsWith("'="));
});
ok("Sheet lỗi khi ghi: trả ok:false (để web giữ lại và gửi lại), có nhật ký", () => {
  const r = createRuntime(); r.post(lead({ lead_id: "L-20261201-first00" }));
  r.failWrites.on = true; const d = r.post(lead({ lead_id: "L-20261201-fail111", so_dien_thoai: "0987654321" }));
  assert.strictEqual(d.ok, false);
  r.failWrites.on = false; const retry = r.post(lead({ lead_id: "L-20261201-fail111", so_dien_thoai: "0987654321" }));
  assert.strictEqual(retry.ok, true); assert.strictEqual(r.sheets["Trang tính1"].rows.length, 3);
});
ok("tab không tồn tại: báo lỗi, không làm hỏng", () => {
  const r = createRuntime({ sheetName: "Khác" }); assert.strictEqual(r.post(lead()).ok, false);
});
ok("ping + stats", () => {
  const r = createRuntime(); r.post(lead()); r.post(lead());
  assert.strictEqual(r.get().ok, true); const s = r.get({ action: "stats" });
  assert.deepStrictEqual([s["Thành công"], s["Trùng"]], [1, 1]);
});

// ---- Báo cáo cho Dashboard ----
const seed = (r) => {
  r.post(lead({ lead_id: "L-20261201-aaaa0001", so_dien_thoai: "0911111111", nguon: "facebook / paid_social", utm_source: "facebook", utm_medium: "paid_social", utm_campaign: "c1", san_pham: "JUMSTART" }));
  r.post(lead({ lead_id: "L-20261201-aaaa0002", utm_source: "", utm_campaign: "", so_dien_thoai: "0922222222", nguon: "Facebook (fbclid)", click_id: "fbclid=1", san_pham: "Trà thảo mộc" }));
  r.post(lead({ lead_id: "L-20261201-aaaa0003", utm_source: "", utm_campaign: "", so_dien_thoai: "0933333333", nguon: "Google (tìm kiếm tự nhiên)", san_pham: "JUMSTART", device: "mobile" }));
  r.post(lead({ lead_id: "L-20261201-aaaa0004", utm_source: "", utm_campaign: "", so_dien_thoai: "0944444444", nguon: "Direct", san_pham: "" }));
  r.post(lead({ lead_id: "L-20261201-aaaa0005", utm_source: "", utm_campaign: "", so_dien_thoai: "0955555555", nguon: "Direct", is_test: true }));
  r.sheets["Trang tính1"].rows[2][20] = "Đã gọi";
};
ok("báo cáo: tắt khi chưa đặt ADMIN_KEY; sai khoá bị từ chối", () => {
  const r = createRuntime(); seed(r);
  assert.strictEqual(r.get({ action: "report" }).error, "no_key");
  const r2 = createRuntime({ props: { ADMIN_KEY: "k1" } }); seed(r2);
  assert.strictEqual(r2.get({ action: "report", key: "sai" }).error, "forbidden");
});
ok("báo cáo: tổng gộp đúng, loại dòng thử nghiệm, KHÔNG lộ họ tên/SĐT", () => {
  const r = createRuntime({ props: { ADMIN_KEY: "k1" } }); seed(r);
  const rep = r.get({ action: "report", key: "k1" });
  assert.strictEqual(rep.total, 4); assert.strictEqual(rep.test, 1); assert.strictEqual(rep.todayCount, 4); assert.strictEqual(rep.unhandled, 3);
  assert.deepStrictEqual(rep.byChannel, { Facebook: 2, "Google (tự nhiên)": 1, Direct: 1 });
  assert.strictEqual(rep.byProduct["(Chưa chọn)"], 1);
  const txt = JSON.stringify(rep);
  assert.ok(!/Nguyễn Thị A|0911111111|0922222222/.test(txt));
});
ok("báo cáo: lọc theo kênh và sản phẩm; khoảng ngày ngoài hôm nay = 0", () => {
  const r = createRuntime({ props: { ADMIN_KEY: "k1" } }); seed(r);
  assert.strictEqual(r.get({ action: "report", key: "k1", nguon: "Facebook" }).total, 2);
  assert.strictEqual(r.get({ action: "report", key: "k1", sp: "JUMSTART" }).total, 2);
  assert.strictEqual(r.get({ action: "report", key: "k1", from: "2020-01-01", to: "2020-01-31" }).total, 0);
});
ok("báo cáo: tab có cấu trúc lạ -> báo layout, không đoán", () => {
  const r = createRuntime({ props: { ADMIN_KEY: "k1" }, preload: [["Cột X"], ["a"]] });
  assert.strictEqual(r.get({ action: "report", key: "k1" }).error, "layout");
});
console.log(`\nĐạt ${n} kiểm thử.`);
