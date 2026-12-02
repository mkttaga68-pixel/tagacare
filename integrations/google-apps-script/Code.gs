/**
 * Nhận Lead từ website Nguyễn Trà Giang -> ghi vào Google Sheet này (Giai đoạn 1, DEC-011).
 * Cài: Tiện ích mở rộng > Apps Script (từ chính Google Sheet đích), dán file này, Triển khai > Ứng dụng web.
 * Xem hướng dẫn: integrations/google-apps-script/HUONG-DAN.md
 * - KHÔNG ghi đè dữ liệu cũ: chỉ thêm dòng mới ở cuối; chỉ tạo dòng tiêu đề khi tab đang trống hoàn toàn.
 * - Chống trùng: theo Lead ID, và cùng SĐT + sản phẩm trong 2 phút.
 * - Nhật ký mọi lần nhận (kể cả trùng/lỗi) ở tab "Nhật ký đồng bộ".
 */
var CFG = {
  SHEET: 'Trang tính1',
  LOG: 'Nhật ký đồng bộ',
  DUP_WINDOW_MS: 2 * 60 * 1000,
  DUP_SCAN_ROWS: 60
};
var HEADERS = [
  'Lead ID', 'Thời gian', 'Họ và tên', 'Số điện thoại', 'Sản phẩm quan tâm', 'Nội dung tư vấn',
  'Trang gửi form', 'Nguồn truy cập', 'UTM Source', 'UTM Medium', 'UTM Campaign', 'UTM Content', 'UTM Term',
  'Device', 'Landing Page', 'Referrer', 'Trạng thái gửi',
  'Cách liên hệ', 'Click ID', 'Nguồn lần đầu', 'Trạng thái xử lý'
];

function doPost(e) {
  var out;
  try {
    var data = JSON.parse((e && e.postData && e.postData.contents) || '{}');
    out = handleLead_(data);
  } catch (err) {
    out = { ok: false, error: 'server' };
    log_('', 'Lỗi', String(err));
  }
  return json_(out);
}

function doGet(e) {
  var p = (e && e.parameter) || {};
  var a = p.action;
  if (a === 'stats') return json_(stats_());
  if (a === 'report') { try { return json_(report_(p)); } catch (err) { return json_({ ok: false, error: 'server' }); } }
  var sh = SpreadsheetApp.getActive().getSheetByName(CFG.SHEET);
  return json_({ ok: !!sh, sheet: CFG.SHEET, rows: sh ? Math.max(0, sh.getLastRow() - 1) : 0, version: 1 });
}

function handleLead_(d) {
  // Bẫy spam: ô ẩn có dữ liệu -> bỏ qua êm, không ghi
  if (d.website) { log_(d.lead_id, 'Spam', 'honeypot'); return { ok: true, spam: true }; }
  var name = clean_(d.ho_ten, 100);
  var phone = normPhone_(d.so_dien_thoai);
  var id = String(d.lead_id || '');
  if (!/^[A-Za-z0-9-]{8,64}$/.test(id)) return { ok: false, error: 'invalid', field: 'lead_id' };
  if (!name) return { ok: false, error: 'invalid', field: 'ho_ten' };
  if (!/^0\d{9,10}$/.test(phone)) return { ok: false, error: 'invalid', field: 'so_dien_thoai' };

  var lock = LockService.getScriptLock();
  lock.waitLock(25000);
  try {
    var sh = sheet_();
    ensureHeaders_(sh);
    var last = sh.getLastRow();
    // 1) trùng Lead ID (gửi lại do mạng chập chờn)
    if (last > 1) {
      var hit = sh.getRange(2, 1, last - 1, 1).createTextFinder(id).matchEntireCell(true).findNext();
      if (hit) { log_(id, 'Trùng', 'Lead ID đã có (dòng ' + hit.getRow() + ')'); return { ok: true, duplicate: true, leadId: id }; }
    }
    // 2) cùng SĐT + sản phẩm trong 2 phút
    var product = clean_(d.san_pham, 200);
    if (last > 1) {
      var from = Math.max(2, last - CFG.DUP_SCAN_ROWS + 1);
      var rows = sh.getRange(from, 1, last - from + 1, 5).getValues();
      var now = Date.now();
      for (var i = rows.length - 1; i >= 0; i--) {
        var t = rows[i][1] instanceof Date ? rows[i][1].getTime() : 0;
        if (t && now - t > CFG.DUP_WINDOW_MS) break;
        if (String(rows[i][3]).replace(/\D/g, '') === phone && String(rows[i][4]) === product) {
          log_(id, 'Trùng', 'Cùng SĐT + sản phẩm trong 2 phút');
          return { ok: true, duplicate: true, leadId: rows[i][0] };
        }
      }
    }
    var row = [
      id, new Date(), name, phone, product, clean_(d.noi_dung, 1000),
      clean_(d.trang_gui_form, 500), clean_(d.nguon, 120),
      clean_(d.utm_source, 120), clean_(d.utm_medium, 120), clean_(d.utm_campaign, 200), clean_(d.utm_content, 200), clean_(d.utm_term, 200),
      clean_(d.device, 20), clean_(d.landing_page, 500), clean_(d.referrer, 500),
      d.is_test ? 'Thử nghiệm' : 'Thành công',
      clean_(d.cach_lien_he, 40), clean_(d.click_id, 200), clean_(d.nguon_lan_dau, 300), 'Mới'
    ];
    var r = last + 1;
    var rng = sh.getRange(r, 1, 1, row.length);
    sh.getRange(r, 4).setNumberFormat('@'); // giữ số 0 đầu của SĐT
    rng.setValues([row]);
    sh.getRange(r, 2).setNumberFormat('dd/MM/yyyy HH:mm:ss');
    log_(id, d.is_test ? 'Thử nghiệm' : 'Thành công', 'dòng ' + r);
    return { ok: true, leadId: id, row: r };
  } finally {
    lock.releaseLock();
  }
}

function sheet_() {
  var sh = SpreadsheetApp.getActive().getSheetByName(CFG.SHEET);
  if (!sh) throw new Error('Không thấy tab ' + CFG.SHEET);
  return sh;
}

// Chỉ tạo tiêu đề khi tab trống hoàn toàn. Nếu đã có dữ liệu thì KHÔNG đụng vào.
function ensureHeaders_(sh) {
  if (sh.getLastRow() === 0 && sh.getLastColumn() === 0) {
    sh.getRange(1, 1, 1, HEADERS.length).setValues([HEADERS]).setFontWeight('bold').setBackground('#e8f1ec');
    sh.setFrozenRows(1);
  }
}

function log_(id, result, detail) {
  try {
    var ss = SpreadsheetApp.getActive();
    var lg = ss.getSheetByName(CFG.LOG);
    if (!lg) {
      lg = ss.insertSheet(CFG.LOG);
      lg.getRange(1, 1, 1, 4).setValues([['Thời gian', 'Lead ID', 'Kết quả', 'Chi tiết']]).setFontWeight('bold');
      lg.setFrozenRows(1);
    }
    lg.appendRow([new Date(), String(id || ''), result, String(detail || '').slice(0, 300)]);
  } catch (e) { /* log lỗi không được làm hỏng việc nhận lead */ }
}

function stats_() {
  var lg = SpreadsheetApp.getActive().getSheetByName(CFG.LOG);
  var s = { ok: true, 'Thành công': 0, 'Thử nghiệm': 0, 'Trùng': 0, 'Lỗi': 0, 'Spam': 0, lastAt: null };
  if (lg && lg.getLastRow() > 1) {
    var v = lg.getRange(2, 1, lg.getLastRow() - 1, 3).getValues();
    v.forEach(function (r) { if (s[r[2]] !== undefined) s[r[2]]++; });
    var t = v[v.length - 1][0];
    s.lastAt = t instanceof Date ? t.toISOString() : String(t);
  }
  return s;
}

function normPhone_(p) {
  var s = String(p || '').replace(/[\s.\-()]/g, '');
  if (/^\+84/.test(s)) s = '0' + s.slice(3);
  else if (/^84\d{9}$/.test(s)) s = '0' + s.slice(2);
  return s;
}

// Cắt độ dài + chặn "công thức" Google Sheets (=, +, -, @ ở đầu ô) để dữ liệu khách không chạy được như công thức.
function clean_(v, max) {
  var s = String(v == null ? '' : v).replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, '').trim().slice(0, max);
  return /^[=+\-@]/.test(s) ? "'" + s : s;
}

function json_(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}

/**
 * Báo cáo tổng hợp Lead cho Dashboard Marketing. CHỈ trả số liệu gộp, KHÔNG trả họ tên/SĐT.
 * Bật bằng cách đặt Script Property ADMIN_KEY (Cài đặt dự án > Thuộc tính tập lệnh). Chưa đặt = tắt.
 * Tham số: key, from, to (yyyy-MM-dd), nguon (kênh), sp (sản phẩm).
 */
function report_(p) {
  var key = PropertiesService.getScriptProperties().getProperty('ADMIN_KEY');
  if (!key) return { ok: false, error: 'no_key' };
  if (String(p.key || '') !== key) return { ok: false, error: 'forbidden' };
  var sh = sheet_(), tz = Session.getScriptTimeZone() || 'Asia/Ho_Chi_Minh';
  var last = sh.getLastRow();
  if (last < 1 || String(sh.getRange(1, 1).getValues()[0][0]) !== 'Lead ID') return { ok: false, error: 'layout' };
  var rows = last > 1 ? sh.getRange(2, 1, last - 1, HEADERS.length).getValues() : [];
  var today = Utilities.formatDate(new Date(), tz, 'yyyy-MM-dd');
  var to = /^\d{4}-\d{2}-\d{2}$/.test(p.to || '') ? p.to : today;
  var from = /^\d{4}-\d{2}-\d{2}$/.test(p.from || '') ? p.from : to;
  var out = { ok: true, generatedAt: new Date().toISOString(), from: from, to: to, today: today, test: 0, total: 0, todayCount: 0, unhandled: 0,
    byDay: {}, byChannel: {}, byProduct: {}, byLanding: {}, byCampaign: {}, byDevice: {}, byStatus: {}, options: { channels: {}, products: {} } };
  rows.forEach(function (r) {
    var t = r[1] instanceof Date ? r[1] : null;
    if (!t) return;
    var day = Utilities.formatDate(t, tz, 'yyyy-MM-dd');
    var ch = channel_(r), prod = String(r[4] || '').trim() || '(Chưa chọn)';
    if (String(r[16]) === 'Thử nghiệm') { if (day >= from && day <= to) out.test++; return; }
    out.options.channels[ch] = 1; out.options.products[prod] = 1;
    if (day < from || day > to) return;
    if (p.nguon && p.nguon !== ch) return;
    if (p.sp && p.sp !== prod) return;
    out.total++;
    if (day === today) out.todayCount++;
    var st = String(r[20] || 'Mới');
    if (st === 'Mới') out.unhandled++;
    inc_(out.byDay, day); inc_(out.byChannel, ch); inc_(out.byProduct, prod);
    inc_(out.byLanding, String(r[14] || '(không rõ)')); inc_(out.byCampaign, String(r[10] || '(không có)'));
    inc_(out.byDevice, String(r[13] || '(không rõ)')); inc_(out.byStatus, st);
  });
  out.options.channels = Object.keys(out.options.channels).sort();
  out.options.products = Object.keys(out.options.products).sort();
  return out;
}
function inc_(o, k) { o[k] = (o[k] || 0) + 1; }

// Gộp nguồn về kênh theo dữ liệu có thật (không đoán): utm/click ID/referrer đã lưu ở các cột
function channel_(r) {
  var label = String(r[7] || '').toLowerCase(), src = String(r[8] || '').toLowerCase(), med = String(r[9] || '').toLowerCase(), cid = String(r[18] || '').toLowerCase();
  var s = src || label;
  if (/facebook|fb|instagram|meta/.test(s) || /fbclid/.test(cid)) return 'Facebook';
  if (/tiktok/.test(s) || /ttclid/.test(cid)) return 'TikTok';
  if (/zalo/.test(s)) return 'Zalo';
  if (/google/.test(s) || /gclid/.test(cid)) return (/cpc|paid|ppc/.test(med) || /gclid/.test(cid) || /ads/.test(label)) ? 'Google Ads' : 'Google (tự nhiên)';
  if (/giới thiệu|referral/.test(label)) return 'Giới thiệu (Referral)';
  if (!label || label === 'direct') return 'Direct';
  return 'Khác';
}
