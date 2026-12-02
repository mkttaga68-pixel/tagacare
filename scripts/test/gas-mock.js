// Giả lập tối thiểu SpreadsheetApp/LockService/ContentService để chạy NGUYÊN FILE Code.gs ngoài Google (kiểm thử).
// Không thay thế việc thử thật trên Google Sheet — chỉ kiểm tra logic.
const fs = require("fs");
const path = require("path");
const vm = require("vm");

function createRuntime(opts = {}) {
  const sheets = {}; // name -> {rows: [[...]]}
  const failWrites = { on: false };
  function mkSheet(name) {
    const s = { name, rows: [], fmt: {}, frozen: 0 };
    sheets[name] = s;
    const api = {
      getLastRow: () => s.rows.length,
      getLastColumn: () => s.rows.reduce((m, r) => Math.max(m, r.length), 0),
      getRange(r, c, nr = 1, nc = 1) {
        return {
          setValues(v) { if (failWrites.on) throw new Error("Service error (giả lập)"); v.forEach((row, i) => { s.rows[r - 1 + i] = s.rows[r - 1 + i] || []; row.forEach((x, j) => (s.rows[r - 1 + i][c - 1 + j] = x)); }); return this; },
          getValues() { const out = []; for (let i = 0; i < nr; i++) { const row = []; for (let j = 0; j < nc; j++) row.push((s.rows[r - 1 + i] || [])[c - 1 + j] ?? ""); out.push(row); } return out; },
          setNumberFormat(f) { s.fmt[`${r},${c}`] = f; return this; },
          setFontWeight() { return this; }, setBackground() { return this; },
          createTextFinder(t) {
            let entire = false;
            return { matchEntireCell(b) { entire = b; return this; },
              findNext() { for (let i = 0; i < nr; i++) { const v = String((s.rows[r - 1 + i] || [])[c - 1] ?? ""); if (entire ? v === t : v.includes(t)) return { getRow: () => r + i }; } return null; } };
          },
        };
      },
      appendRow(row) { if (failWrites.on) throw new Error("Service error (giả lập)"); s.rows.push(row); },
      setFrozenRows(n) { s.frozen = n; },
    };
    return api;
  }
  const apis = {};
  const ss = {
    getSheetByName: (n) => (sheets[n] ? apis[n] : null),
    insertSheet: (n) => { apis[n] = mkSheet(n); return apis[n]; },
  };
  if (opts.sheetName !== null) { apis[opts.sheetName || "Trang tính1"] = mkSheet(opts.sheetName || "Trang tính1"); }
  if (opts.preload) opts.preload.forEach((r) => sheets[opts.sheetName || "Trang tính1"].rows.push(r));
  const ctx = {
    console, Date, JSON, String, Math, Error, RegExp,
    SpreadsheetApp: { getActive: () => ss },
    Session: { getScriptTimeZone: () => "UTC" },
    Utilities: { formatDate: (d, tz, f) => d.toISOString().slice(0, 10) },
    PropertiesService: { getScriptProperties: () => ({ getProperty: (k) => (opts.props || {})[k] || null }) },
    LockService: { getScriptLock: () => ({ waitLock() {}, releaseLock() {} }) },
    ContentService: { MimeType: { JSON: "json" }, createTextOutput: (t) => ({ text: t, setMimeType() { return this; }, getContent: () => t }) },
  };
  vm.createContext(ctx);
  vm.runInContext(fs.readFileSync(path.join(__dirname, "../../integrations/google-apps-script/Code.gs"), "utf8"), ctx);
  const post = (obj) => JSON.parse(ctx.doPost({ postData: { contents: typeof obj === "string" ? obj : JSON.stringify(obj) } }).getContent());
  const get = (params) => JSON.parse(ctx.doGet({ parameter: params || {} }).getContent());
  return { sheets, post, get, failWrites, ctx };
}
module.exports = { createRuntime };
