// NTG MVP — JS thuần, không framework.
// CMS:CONFIG-BEGIN
var NTG_LEAD_ENDPOINT = "https://script.google.com/macros/s/AKfycbz3-vglDd1hcEvgc3RaQxLpPIgDHIIQgs7zI81_q1m8yQM1mgLNiBlGI0PUQuw_2GNQ/exec";
// CMS:CONFIG-END
// CMS:TRACK-BEGIN
var NTG_TRACK = {"ga4_id":"G-HW9JBJYZ3K","meta_pixel_id":"1129283253216977"};
// CMS:TRACK-END

// ===== Nguồn truy cập (UTM, click ID, first/last touch) + gửi Lead (Giai đoạn 1, DEC-011) =====
// Chỉ lưu thông tin chiến dịch (không lưu họ tên/SĐT) trong localStorage của trình duyệt khách.
var NTG = (function () {
  var KA = "ntg_attr_v1", KQ = "ntg_lead_queue_v1";
  function store() { try { return window.localStorage; } catch (e) { return null; } }
  function rd(k) { try { return JSON.parse(store().getItem(k) || "null"); } catch (e) { return null; } }
  function wr(k, v) { try { store().setItem(k, JSON.stringify(v)); } catch (e) {} }
  function host(u) { try { return new URL(u).hostname.replace(/^www\./, ""); } catch (e) { return ""; } }
  function device() {
    var ua = navigator.userAgent || "";
    if (/iPad|Tablet|PlayBook|Silk/i.test(ua) || (/Android/i.test(ua) && !/Mobile/i.test(ua))) return "tablet";
    return /Mobi|iPhone|Android/i.test(ua) ? "mobile" : "desktop";
  }
  function label(t) {
    // Không đoán: chỉ dùng thông tin có thật (utm_source > click ID > referrer > Direct)
    if (t.utm_source) return t.utm_source + (t.utm_medium ? " / " + t.utm_medium : "");
    if (t.fbclid) return "Facebook (fbclid)";
    if (t.gclid) return "Google Ads (gclid)";
    if (t.ttclid) return "TikTok (ttclid)";
    var h = host(t.referrer);
    if (!h) return "Direct";
    if (/(^|\.)google\./.test(h)) return "Google (tìm kiếm tự nhiên)";
    if (/facebook\.com$|fb\.com$|^l\.facebook|^m\.facebook/.test(h)) return "Facebook (giới thiệu)";
    if (/tiktok\.com$/.test(h)) return "TikTok (giới thiệu)";
    if (/zalo\.me$/.test(h)) return "Zalo (giới thiệu)";
    return "Giới thiệu: " + h;
  }
  function capture() {
    var q = new URLSearchParams(location.search), t = {};
    ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "fbclid", "gclid", "ttclid"].forEach(function (k) { if (q.get(k)) t[k] = q.get(k).slice(0, 200); });
    var ref = document.referrer || "";
    var external = ref && host(ref) !== location.hostname.replace(/^www\./, "");
    var hasCampaign = Object.keys(t).length > 0;
    t.referrer = external ? ref.slice(0, 500) : "";
    t.landing = location.origin + location.pathname;
    t.ts = new Date().toISOString();
    var a = rd(KA) || {};
    if (!a.first) a.first = t;                       // First touch: ghi đúng 1 lần
    if (hasCampaign || external || !a.last) a.last = t; // Last touch: chỉ đổi khi có chiến dịch/nguồn ngoài mới
    wr(KA, a);
  }
  function context() {
    var a = rd(KA) || {}, l = a.last || {}, f = a.first || {};
    return {
      nguon: label(l), utm_source: l.utm_source || "", utm_medium: l.utm_medium || "", utm_campaign: l.utm_campaign || "",
      utm_content: l.utm_content || "", utm_term: l.utm_term || "",
      click_id: [l.fbclid && "fbclid=" + l.fbclid, l.gclid && "gclid=" + l.gclid, l.ttclid && "ttclid=" + l.ttclid].filter(Boolean).join("; "),
      referrer: l.referrer || "", landing_page: f.landing || location.origin + location.pathname,
      nguon_lan_dau: label(f) + (f.utm_campaign ? " / " + f.utm_campaign : ""),
      device: device()
    };
  }
  function newId() {
    var d = new Date(), p = function (n) { return (n < 10 ? "0" : "") + n; };
    var r = (window.crypto && crypto.getRandomValues) ? Array.prototype.map.call(crypto.getRandomValues(new Uint8Array(4)), function (b) { return ("0" + b.toString(16)).slice(-2); }).join("") : Math.random().toString(16).slice(2, 10);
    return "L-" + d.getFullYear() + p(d.getMonth() + 1) + p(d.getDate()) + "-" + r;
  }
  function post(item) {
    return fetch(NTG_LEAD_ENDPOINT, { method: "POST", headers: { "Content-Type": "text/plain;charset=utf-8" }, body: JSON.stringify(item), redirect: "follow" })
      .then(function (r) { return r.json(); });
  }
  function queue() { return rd(KQ) || []; }
  function flush() {
    if (!NTG_LEAD_ENDPOINT || !navigator.onLine) return;
    var q = queue(); if (!q.length) return;
    q.forEach(function (item) {
      post(item).then(function (res) {
        if (res && (res.ok || res.error === "invalid")) wr(KQ, queue().filter(function (x) { return x.lead_id !== item.lead_id; }));
      }).catch(function () {});
    });
  }
  /** Gửi lead. Resolve {status:"saved"|"queued"|"invalid"}. Chỉ "saved" mới được báo thành công. */
  function submit(item) {
    return post(item).then(function (res) {
      if (res && res.ok) return { status: "saved", duplicate: !!res.duplicate };
      if (res && res.error === "invalid") return { status: "invalid", field: res.field };
      throw new Error("server");
    }).catch(function () {
      var q = queue(); q.push(item); wr(KQ, q.slice(-20));
      return { status: "queued" };
    });
  }
  capture();
  window.addEventListener("online", flush);
  setTimeout(flush, 1500);
  return { context: context, newId: newId, submit: submit, enabled: function () { return !!NTG_LEAD_ENDPOINT; } };
})();

// ===== Đo lường (Giai đoạn 2, DEC-012): bộ sự kiện tập trung + công cụ chỉ tải SAU KHI khách đồng ý =====
// ID cấu hình trong CMS (Cài đặt > Tracking & Marketing). Có GTM -> GTM chịu trách nhiệm phát GA4/Pixel (không cài trùng trực tiếp).
var NTGT = (function () {
  var FBC_TS = Date.now(), C = NTG_TRACK || {}, KC = "ntg_consent_v1", pending = [], consent = null, loaded = false;
  var debug = /[?&]ntg_debug=1/.test(location.search);
  function ls() { try { return window.localStorage; } catch (e) { return null; } }
  function getConsent() { try { return JSON.parse(ls().getItem(KC) || "null"); } catch (e) { return null; } }
  function setConsent(v) { try { ls().setItem(KC, JSON.stringify(v)); } catch (e) {} }
  function rid() { return (window.crypto && crypto.getRandomValues) ? Array.prototype.map.call(crypto.getRandomValues(new Uint8Array(8)), function (b) { return ("0" + b.toString(16)).slice(-2); }).join("") : String(Math.random()).slice(2); }
  function sid() { try { var k = "ntg_sid", v = sessionStorage.getItem(k); if (!v) { v = rid(); sessionStorage.setItem(k, v); } return v; } catch (e) { return "na"; } }
  function pageInfo() {
    var p = location.pathname.replace(/\/index\.html$/, "/"), m;
    if (p === "/" || p === "") return { type: "home" };
    if (/\/san-pham\.html$/.test(p)) return { type: "product_list" };
    if ((m = p.match(/\/san-pham\/([^\/]+?)(\.html)?$/))) return { type: "product", id: m[1] };
    if (/\/blog\/$/.test(p)) return { type: "blog_list" };
    if ((m = p.match(/\/blog\/([^\/]+?)(\.html)?$/))) return { type: "blog_post", id: m[1] };
    if (/chat-luong/.test(p)) return { type: "quality" };
    if (/lien-he/.test(p)) return { type: "contact" };
    if (/gioi-thieu/.test(p)) return { type: "about" };
    if (/cau-chuyen-khach-hang|ket-qua/.test(p)) return { type: "stories" };
    if (/chinh-sach/.test(p)) return { type: "policy" };
    return { type: "other" };
  }
  var VIA_GTM = !!C.gtm_id;
  function allowed(kind) { return consent && consent[kind]; }
  // ---- nạp công cụ (chỉ gọi sau khi có đồng ý) ----
  function loadScript(src) { var s = document.createElement("script"); s.async = true; s.src = src; document.head.appendChild(s); }
  function boot() {
    if (loaded) return; loaded = true;
    window.dataLayer = window.dataLayer || [];
    if (VIA_GTM) {
      window.dataLayer.push({ "gtm.start": Date.now(), event: "gtm.js" });
      loadScript("https://www.googletagmanager.com/gtm.js?id=" + encodeURIComponent(C.gtm_id));
      return; // GA4/Pixel/Clarity do GTM quản lý -> không cài trực tiếp để khỏi trùng
    }
    if (C.ga4_id && allowed("a")) {
      window.gtag = function () { window.dataLayer.push(arguments); };
      gtag("js", new Date()); gtag("config", C.ga4_id, { send_page_view: false });
      loadScript("https://www.googletagmanager.com/gtag/js?id=" + encodeURIComponent(C.ga4_id));
    }
    if (C.clarity_id && allowed("a")) {
      (function (c, l, a, r, i, t, y) { c[a] = c[a] || function () { (c[a].q = c[a].q || []).push(arguments); }; t = l.createElement(r); t.async = 1; t.src = "https://www.clarity.ms/tag/" + i; y = l.getElementsByTagName(r)[0]; y.parentNode.insertBefore(t, y); })(window, document, "clarity", "script", C.clarity_id);
    }
    if (C.meta_pixel_id && allowed("m")) {
      (function (f, b, e, v, n, t, s) { if (f.fbq) return; n = f.fbq = function () { n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments); }; if (!f._fbq) f._fbq = n; n.push = n; n.loaded = !0; n.version = "2.0"; n.queue = []; t = b.createElement(e); t.async = !0; t.src = v; s = b.getElementsByTagName(e)[0]; s.parentNode.insertBefore(t, s); })(window, document, "script", "https://connect.facebook.net/en_US/fbevents.js");
      fbq("init", C.meta_pixel_id);
    }
    if (C.tiktok_pixel_id && allowed("m")) {
      (function (w, d, t) { w.TiktokAnalyticsObject = t; var ttq = w[t] = w[t] || []; ttq.methods = ["page", "track", "identify", "instances", "debug", "on", "off", "once", "ready", "alias", "group", "enableCookie", "disableCookie"]; ttq.setAndDefer = function (t, e) { t[e] = function () { t.push([e].concat(Array.prototype.slice.call(arguments, 0))); }; }; for (var i = 0; i < ttq.methods.length; i++) ttq.setAndDefer(ttq, ttq.methods[i]); ttq.load = function (e) { var n = "https://analytics.tiktok.com/i18n/pixel/events.js"; ttq._i = ttq._i || {}; ttq._i[e] = []; ttq._i[e]._u = n; ttq._t = ttq._t || {}; ttq._t[e] = +new Date; var o = d.createElement("script"); o.async = !0; o.src = n + "?sdkid=" + e + "&lib=" + t; var a = d.getElementsByTagName("script")[0]; a.parentNode.insertBefore(o, a); }; ttq.load(C.tiktok_pixel_id); })(window, document, "ttq");
    }
  }
  // ---- phát một sự kiện tới đúng công cụ ----
  var META = { page_view: "PageView", view_item: "ViewContent", search: "Search", generate_lead: "Lead", click_zalo: "Contact", click_messenger: "Contact", click_hotline: "Contact" };
  var TT = { view_item: "ViewContent", search: "Search", generate_lead: "SubmitForm", click_zalo: "Contact", click_messenger: "Contact", click_hotline: "Contact" };
  function dispatch(p) {
    if (debug) console.log("[NTG]", p.event, p);
    if (VIA_GTM) { window.dataLayer.push(p); return; }
    var prm = {}; Object.keys(p).forEach(function (k) { if (k !== "event") prm[k] = p[k]; });
    if (window.gtag && C.ga4_id && allowed("a")) gtag("event", p.event, prm);
    if (window.clarity && C.clarity_id && allowed("a") && p.event !== "page_view") clarity("event", p.event);
    if (window.fbq && C.meta_pixel_id && allowed("m") && META[p.event]) fbq("track", META[p.event], p.product_id ? { content_ids: [p.product_id], content_type: "product" } : {}, { eventID: p.event_id });
    if (window.ttq && C.tiktok_pixel_id && allowed("m")) {
      if (p.event === "page_view") ttq.page(); else if (TT[p.event]) ttq.track(TT[p.event], p.product_id ? { content_id: p.product_id } : {}, { event_id: p.event_id });
    }
  }
  function track(name, extra) {
    var pi = pageInfo(), ctx = NTG.context();
    var p = { event: name, event_id: (extra && extra.event_id) || rid(), timestamp: new Date().toISOString(), page_url: location.origin + location.pathname, page_type: pi.type, device_type: ctx.device, session_id: sid(), campaign_source: ctx.nguon, utm_campaign: ctx.utm_campaign };
    if (pi.type === "product") p.product_id = pi.id;
    if (extra) Object.keys(extra).forEach(function (k) { p[k] = extra[k]; });
    if (consent === null) { pending.push(p); return; } // chờ khách chọn
    if (!allowed("a") && !allowed("m")) return;        // từ chối -> không phát gì
    emit(p);
  }
  // ---- gửi cùng sự kiện lên máy chủ (Meta CAPI / TikTok Events API) — chỉ khi có đồng ý Marketing; cùng event_id để khử trùng với Pixel ----
  var SERVER_EVENTS = { page_view: 1, view_item: 1, search: 1, generate_lead: 1, click_zalo: 1, click_messenger: 1, click_hotline: 1 };
  function cookie(n) { var m = document.cookie.match(new RegExp("(?:^|; )" + n + "=([^;]*)")); return m ? decodeURIComponent(m[1]) : ""; }
  function serverSend(p) {
    if (!C.worker_url || !allowed("m") || !SERVER_EVENTS[p.event]) return;
    var cid = NTG.context().click_id || "", ttclid = (cid.match(/ttclid=([^;]+)/) || [])[1] || "", fbclid = (cid.match(/fbclid=([^;]+)/) || [])[1] || "";
    var body = { event_name: p.event, event_id: p.event_id, event_time: Math.floor(Date.parse(p.timestamp) / 1000), page_url: p.page_url, referrer: (document.referrer || "").slice(0, 300), consent_marketing: true,
      fbp: cookie("_fbp"), fbc: cookie("_fbc") || (fbclid ? "fb.1." + FBC_TS + "." + fbclid : ""), ttp: cookie("_ttp"), ttclid: ttclid, product_id: p.product_id || "", search_term: p.search_term || "" };
    try { fetch(C.worker_url.replace(/\/$/, "") + "/api/event", { method: "POST", headers: { "Content-Type": "text/plain;charset=utf-8" }, body: JSON.stringify(body), keepalive: true }).catch(function () {}); } catch (e) {}
  }
  function emit(p) { dispatch(p); serverSend(p); }
  function anyTool() { return !!(C.gtm_id || C.ga4_id || C.meta_pixel_id || C.tiktok_pixel_id || C.clarity_id); }
  function init() {
    if (!anyTool()) return;                           // chưa cấu hình công cụ nào: không phát gì
    // Không hiện banner xin đồng ý — coi như đồng ý đo lường ngay khi vào trang (quyết định anh Minh).
    var c = getConsent(); consent = c ? { a: !!c.a, m: !!c.m } : { a: true, m: true };
    if (!c) setConsent({ a: 1, m: 1, ts: Date.now() });
    if (consent.a || consent.m) boot();
    var pi = pageInfo();
    track("page_view");
    if (pi.type === "product_list") track("view_item_list");
    if (pi.type === "product") track("view_item");
    if (pi.type === "blog_post") track("view_blog");
    if (pi.type === "quality") track("view_quality_document");
    document.addEventListener("click", function (e) {
      var a = e.target.closest && e.target.closest("a[href]"); if (!a) return; var h = a.getAttribute("href") || "";
      if (/zalo\.me/.test(h)) track("click_zalo"); else if (/m\.me|messenger\.com/.test(h)) track("click_messenger"); else if (/^tel:/.test(h)) track("click_hotline");
    });
    var started = {};
    document.addEventListener("focusin", function (e) { var f = e.target.closest && e.target.closest("form[data-lead-form]"); if (f && !started[f.className + f.querySelector("input").id]) { started[f.className + f.querySelector("input").id] = 1; track("form_start"); } });
    var st; document.addEventListener("input", function (e) { if (e.target.closest && e.target.closest(".header-search") && e.target.value && e.target.value.trim().length >= 2) { clearTimeout(st); var q = e.target.value; st = setTimeout(function () { track("search", { search_term: q.slice(0, 60) }); }, 900); } });
  }
  return { track: track, init: init, status: function () { return { consent: consent, via_gtm: VIA_GTM, loaded: loaded }; } };
})();

document.addEventListener("DOMContentLoaded", function () {
  NTGT.init();
  // Toggle menu mobile
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.querySelector("nav.main-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var o = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", o ? "true" : "false");
    });
  }
  // Nút tìm kiếm trên điện thoại: mở / đóng ô tìm kiếm dưới hàng logo
  var st = document.querySelector(".search-toggle");
  var hd = document.querySelector(".site-header");
  if (st && hd) {
    st.addEventListener("click", function () {
      var o = hd.classList.toggle("search-open");
      st.setAttribute("aria-expanded", o ? "true" : "false");
      if (o) { var i = hd.querySelector(".header-search input"); if (i) i.focus(); }
    });
  }


  // Tìm kiếm nhanh trong header (danh sách trang/bài viết, không cần backend)
  var INDEX = [
    // CMS:SEARCH-BEGIN
    ["san-pham/g-fiber-complex.html","Bột hỗn hợp rau xanh G-Fiber Complex","chất xơ inulin vỏ hạt mã đề rau xanh fiber"],
    ["san-pham/tra-thao-moc.html","Trà thảo mộc Trà Giang (túi lọc)","trà thảo mộc lá sen phan tả diệp tối"],
    ["san-pham/jumstart.html","Nước uống thảo mộc hỗn hợp JUMSTART","jumstart nước uống hồng sâm bứa"],
    ["san-pham/combo-3-san-pham.html","Combo 3 sản phẩm Trà Giang","combo bộ ba g-fiber trà thảo mộc jumstart"],
    ["blog/nhin-an-gian-doan-cho-nguoi-moi-bat-dau.html","Nhịn ăn gián đoạn cho người mới bắt đầu: giữ dáng không sợ đói","nhịn ăn gián đoạn cho người mới bắt đầu 16/8 14 tiếng đúng cách giữ dáng giảm cân mà không bị đói phụ nữ 30 tuổi cẩm nang miễn phí"],
    ["blog/cach-giam-mo-khong-mat-co-bap.html","Cách giảm mỡ mà không mất cơ bắp: bí quyết giữ dáng săn chắc, khỏe mạnh","giảm mỡ không mất cơ giữ cơ bắp khi giảm cân chất đạm protein tập kháng lực chất xơ đường ruột g-fiber jumstart trà thảo mộc"],
    ["blog/di-du-lich-xa-chuong-bung-tao-bon-bi-kip-bung-em.html","Đi du lịch xa hay chướng bụng, táo bón? Bí kíp bỏ túi giúp bụng êm cả chuyến đi","đi du lịch chướng bụng táo bón đầy hơi khi đi xa chất xơ g-fiber jumstart trà thảo mộc thải độc đường ruột"],
    ["blog/7-loai-rau-cu-nhay-cam-insulin-giam-mo-bung.html","7 loại rau củ quen thuộc càng ăn càng nhạy cảm insulin, giúp giảm mỡ bụng tự nhiên","nhạy cảm insulin giảm mỡ bụng rau củ ổn định đường huyết chất xơ trà giang g-fiber"],
    ["blog/tra-giang-co-phai-thuoc-giam-can-cap-toc-khong.html","Sản phẩm Trà Giang có phải thuốc giảm cân cấp tốc không? Bóc trần sự thật","trà giang có phải thuốc giảm cân không giảm cân cấp tốc chất xơ thải độc đường ruột g-fiber jumstart trà thảo mộc"],
    ["blog/bac-si-nguoi-my-tap-gym-van-thua-23kg.html","Bác sĩ người Mỹ tập gym vẫn thừa 23kg - bí quyết lột xác rẻ bèo ngoài chợ","chất xơ thực vật giảm cân bác sĩ chất xơ rẻ tiền thải độc đường ruột trà giang g-fiber"],
    ["blog/chi-lan-giam-4kg-don-tet.html","Giảm cân Trà Giang có hiệu quả? Hành trình chị Lan giảm 4kg về đích đón Tết","giảm cân trà giang giảm cân trà giang có hiệu quả không hành trình giảm cân trà giang bộ 3 trà giang thải độc đường ruột trà giang"],
    ["blog/fiber-detox-tra-giang-co-tot-khong.html","Fiber detox Trà Giang có tốt không? Review chi tiết từ cơ chế đến trải nghiệm thực tế","fiber detox trà giang có tốt không g-fiber complex giảm cân trà giang có hiệu quả không thải độc đường ruột trà giang bộ 3 trà giang"],
    ["blog/giam-can-tra-giang-co-hieu-qua-khong.html","Giảm cân Trà Giang có hiệu quả không hay chỉ là quảng cáo?","giảm cân hiệu quả quảng cáo thật hay giả bụng to combo g-fiber jumstart trà thảo mộc"],
    ["blog/chat-xo-re-tien-cuu-voc-dang.html","Tại sao thứ rẻ tiền nhất từ thực vật lại cứu được vóc dáng và đường ruột?","chất xơ thực vật rau củ đường ruột vóc dáng bác sĩ will bulsiewicz chất xơ diệu kỳ lợi khuẩn"],
    ["blog/cai-do-ngot-khong-can-gong-minh.html","Làm sao để cai nghiện đồ ngọt mà không cần phải gồng mình chịu đựng?","cai đồ ngọt thèm ngọt trà sữa bánh kẹo đường chất xơ đường ruột combo g-fiber jumstart trà thảo mộc"],
    ["blog/di-tiec-an-co-bung-van-em.html","Bí quyết đi tiệc, ăn cỗ thả ga mà sáng hôm sau bụng vẫn êm, không lo tích mỡ","đi tiệc ăn cỗ cưới liên hoan bia rượu dầu mỡ đầy bụng combo jumstart g-fiber trà thảo mộc"],
    ["blog/vi-sao-nhin-an-bung-van-to.html","Vì sao càng nhịn ăn, bụng lại càng to?","nhịn ăn bụng to đầy hơi chất xơ đường ruột combo g-fiber jumstart trà thảo mộc"],
    ["blog/huong-dan-su-dung-combo-tra-giang.html","Hướng dẫn sử dụng chi tiết bộ 3 thải độc & hỗ trợ vóc dáng cùng Trà Giang","combo hướng dẫn cách dùng pha jumstart g-fiber trà thảo mộc túi lọc"],
    ["blog/san-pham-co-an-toan-co-tac-dung-phu-khong.html","Sợ nhất là mua phải thuốc giảm cân trôi nổi. Vậy sản phẩm Trà Giang có an toàn không, cơ chế ra sao?","an toàn tác dụng phụ thuốc giảm cân trôi nổi đi ngoài cơ chế bác sĩ"],
    ["blog/bot-nua-chen-com-can-van-dung-yen.html","Bớt nửa chén cơm, đi bộ thêm nửa tiếng mà cân vẫn đứng yên: sự thật ít ai nói","combo chất xơ trà thảo mộc giảm cân mỡ cơ ruột"],
    ["blog/la-sen-va-tra-thao-moc.html","Bí quyết nhẹ bụng, hỗ trợ giảm cân tự nhiên từ lá sen sau bữa tối","lá sen trà thảo mộc bữa tối giảm cân"],
    ["blog/chat-xo-yen-mach-va-vo-hat-ma-de.html","Bí quyết bổ sung chất xơ cho người bận rộn: thói quen 30 giây mỗi sáng","chất xơ yến mạch mã đề fiber"],
    // CMS:SEARCH-END
    ["san-pham.html", "Sản phẩm", "bột rau xanh g-fiber trà thảo mộc nước uống jumstart combo"],
    ["cau-chuyen-khach-hang.html", "Video khách hàng", "phản hồi feedback câu chuyện video khách hàng"],
    ["ket-qua.html", "Kết quả khách hàng", "kết quả trước sau hình ảnh khách hàng giảm cân vòng bụng câu chuyện"],
    ["gioi-thieu.html", "Nguyễn Trà Giang là ai", "giới thiệu trà giang"],
    ["chat-luong.html", "Thông tin chất lượng", "chất lượng nhãn thành phần cách dùng cảnh báo"],
    ["lien-he.html", "Liên hệ", "zalo hotline tư vấn"],
    ["blog/index.html", "Cẩm nang & Blog", "bài viết kiến thức"]
  ];
  function fold(t) { return (t || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/đ/g, "d"); }
  var box = document.querySelector(".header-search");
  if (box) {
    var root = box.getAttribute("data-root") || "";
    var input = box.querySelector("input");
    var out = box.querySelector(".search-results");
    function find(q) {
      var k = fold(q).trim(); if (!k) return [];
      return INDEX.filter(function (r) { return fold(r[1] + " " + r[2]).indexOf(k) !== -1; }).slice(0, 6);
    }
    function render() {
      var r = find(input.value);
      if (!input.value.trim()) { out.style.display = "none"; return; }
      out.innerHTML = r.length
        ? r.map(function (x) { return '<a href="' + root + x[0] + '">' + x[1] + "</a>"; }).join("")
        : "<a>Chưa có kết quả. Anh chị thử từ khóa khác hoặc nhắn Zalo cho Trà Giang.</a>";
      out.style.display = "block";
    }
    input.addEventListener("input", render);
    box.querySelector("form").addEventListener("submit", function (e) {
      e.preventDefault(); var r = find(input.value);
      if (r.length) window.location.href = root + r[0][0]; else render();
    });
    document.addEventListener("click", function (e) { if (!box.contains(e.target)) out.style.display = "none"; });
  }


  // ===== Trang bài viết: mục lục, thời gian đọc, cột phải trượt theo, thanh tiến độ =====
  var articleMain = document.querySelector(".article-main");
  var side = document.querySelector(".article-side");
  if (articleMain) {
    // thời gian đọc (tính từ số chữ thật của bài)
    var meta = document.querySelector(".article-meta .readtime");
    if (meta) {
      var words = (articleMain.innerText || "").trim().split(/\s+/).length;
      meta.textContent = "Khoảng " + Math.max(1, Math.round(words / 200)) + " phút đọc";
    }
    // mục lục từ các tiêu đề h2
    var heads = [].slice.call(articleMain.querySelectorAll("h2")).filter(function (h) { return !h.closest(".related"); });
    var tocBox = document.querySelector(".side-toc");
    if (tocBox && heads.length > 1) {
      var ol = document.createElement("ol");
      heads.forEach(function (h, i) {
        h.id = h.id || "muc-" + (i + 1);
        var li = document.createElement("li");
        var a = document.createElement("a");
        a.href = "#" + h.id;
        a.textContent = h.textContent.replace(/^\s*\d+\.\s*/, "");
        li.appendChild(a); ol.appendChild(li);
      });
      tocBox.appendChild(ol);
      tocBox.classList.add("has-items");
      var links = [].slice.call(ol.querySelectorAll("a"));
      var spy = function () {
        var cur = 0;
        heads.forEach(function (h, i) { if (h.getBoundingClientRect().top < 140) cur = i; });
        links.forEach(function (l, i) { l.classList.toggle("active", i === cur); });
      };
      window.addEventListener("scroll", spy, { passive: true }); spy();
    }
    // thanh tiến độ đọc
    var bar = document.createElement("div");
    bar.className = "read-progress"; document.body.appendChild(bar);
    var prog = function () {
      var r = articleMain.getBoundingClientRect();
      var total = r.height - window.innerHeight * 0.6;
      var done = Math.min(Math.max(-r.top + 80, 0), total);
      bar.style.width = (total > 0 ? (done / total) * 100 : 0) + "%";
    };
    window.addEventListener("scroll", prog, { passive: true }); prog();
  }
  // cột phải bám theo: nếu cao hơn màn hình thì cho trượt hết nội dung (top âm), nếu thấp thì dính dưới menu
  if (side) {
    var fitSide = function () {
      var nav = document.querySelector(".nav-bar");
      var navH = nav ? nav.getBoundingClientRect().height : 0;
      var gap = 16, avail = window.innerHeight - navH - gap * 2;
      var h = side.offsetHeight;
      side.style.top = (h > avail ? (window.innerHeight - h - gap) : (navH + gap)) + "px";
    };
    fitSide();
    window.addEventListener("resize", fitSide);
    window.addEventListener("load", fitSide);
    if (window.ResizeObserver) new ResizeObserver(fitSide).observe(side);
  }

  // ===== Cửa sổ phát video (video nhỏ ở cột phải) =====
  var modal;
  function openVideo(id) {
    if (!modal) {
      modal = document.createElement("div");
      modal.className = "vid-modal";
      modal.innerHTML = '<div class="vm-box"><button class="vm-close" aria-label="Đóng">&times;</button></div>';
      document.body.appendChild(modal);
      var close = function () { modal.classList.remove("open"); var f = modal.querySelector("iframe"); if (f) f.remove(); };
      modal.addEventListener("click", function (e) { if (e.target === modal || e.target.classList.contains("vm-close")) close(); });
      document.addEventListener("keydown", function (e) { if (e.key === "Escape") close(); });
    }
    var f = document.createElement("iframe");
    f.src = "https://www.youtube-nocookie.com/embed/" + id + "?autoplay=1";
    f.allow = "autoplay; encrypted-media; picture-in-picture; fullscreen";
    f.allowFullscreen = true;
    modal.querySelector(".vm-box").appendChild(f);
    modal.classList.add("open");
  }


  // Giấy tờ công bố: chỉ để xem, chặn chuột phải, kéo thả, chọn và nhấn giữ lưu ảnh
  document.querySelectorAll("[data-protect]").forEach(function (el) {
    ["contextmenu", "dragstart", "selectstart"].forEach(function (ev) {
      el.addEventListener(ev, function (e) { e.preventDefault(); });
    });
  });

  // Trang sản phẩm: bấm ảnh nhỏ để đổi ảnh lớn
  var pdMain = document.querySelector(".pd-main img");
  document.querySelectorAll(".pd-thumbs button").forEach(function (b) {
    b.addEventListener("click", function () {
      if (pdMain) pdMain.src = b.getAttribute("data-src");
      document.querySelectorAll(".pd-thumbs button").forEach(function (x) { x.classList.remove("on"); });
      b.classList.add("on");
    });
  });


  // ===== Hiệu ứng & chi tiết nhỏ =====
  // Nút lên đầu trang + đổ bóng thanh menu khi cuộn
  var navBar = document.querySelector(".nav-bar");
  var toTop = document.createElement("button");
  toTop.className = "to-top"; toTop.type = "button"; toTop.setAttribute("aria-label", "Lên đầu trang"); toTop.innerHTML = "&#8593;";
  document.body.appendChild(toTop);
  toTop.addEventListener("click", function () { window.scrollTo({ top: 0, behavior: "smooth" }); });
  var onScrollUi = function () {
    var y = window.pageYOffset || document.documentElement.scrollTop;
    toTop.classList.toggle("show", y > 700);
    if (navBar) navBar.classList.toggle("stuck", y > 120);
  };
  window.addEventListener("scroll", onScrollUi, { passive: true }); onScrollUi();

  // Hiện dần khi cuộn tới (thẻ, tiêu đề mục, khối nội dung)
  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var targets = document.querySelectorAll(".section-head, .pcard, .card, .video-card, .post-card, .trust-card, .about-teaser, .pd-sec, .pd-band, .related-item, .cta-band .band-wrap > *");
  if (!reduce && "IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } });
    }, { threshold: 0.08, rootMargin: "0px 0px -40px 0px" });
    targets.forEach(function (el) {
      var sib = el.parentElement ? [].slice.call(el.parentElement.children).filter(function (x) { return x.className === el.className; }) : [el];
      var idx = Math.max(0, sib.indexOf(el));
      el.classList.add("reveal"); el.style.setProperty("--d", Math.min(idx, 5) * 0.08 + "s");
      // khi hiện xong thì bỏ lớp hiệu ứng để thẻ trở lại hiệu ứng rê chuột riêng (nhanh, 0.15s)
      el.addEventListener("transitionend", function done(ev) {
        if (ev.target !== el || ev.propertyName !== "opacity") return;
        el.classList.remove("reveal", "in"); el.style.removeProperty("--d"); el.removeEventListener("transitionend", done);
      });
      var r = el.getBoundingClientRect();
      if (r.top < window.innerHeight * 0.95 && r.bottom > 0) { el.classList.add("in"); } else { io.observe(el); }
    });
  }

  // Lọc bài viết theo chủ đề (trang Cẩm nang)
  var filterChips = document.querySelectorAll(".chip[data-filter]");
  if (filterChips.length) {
    var cards = document.querySelectorAll("[data-cat]");
    var apply = function (cat) {
      filterChips.forEach(function (c) { c.classList.toggle("active", c.getAttribute("data-filter") === cat); });
      cards.forEach(function (card) { card.style.display = (cat === "all" || card.getAttribute("data-cat") === cat) ? "" : "none"; });
    };
    filterChips.forEach(function (c) { c.addEventListener("click", function (e) { e.preventDefault(); apply(c.getAttribute("data-filter")); }); });
    var q = new URLSearchParams(window.location.search).get("cat");
    apply(q && document.querySelector('.chip[data-filter="' + q + '"]') ? q : "all");
  }


  // Trang Câu chuyện khách hàng: lọc theo nhóm chủ đề
  var ccChips = document.querySelectorAll(".cc-chip");
  if (ccChips.length) {
    ccChips.forEach(function (c) {
      c.addEventListener("click", function () {
        var f = c.getAttribute("data-filter");
        ccChips.forEach(function (x) { x.classList.toggle("active", x === c); });
        document.querySelectorAll(".cc-group").forEach(function (g) {
          g.style.display = (f === "all" || g.getAttribute("data-group") === f) ? "" : "none";
        });
      });
    });
  }

  // Biểu mẫu để lại thông tin: kiểm tra phía trình duyệt. MVP chưa nối nơi lưu dữ liệu thật (xem project/backlog.md REQ-006).
  document.querySelectorAll("form[data-lead-form]").forEach(function (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var hp = form.querySelector("[name=website]");
      if (hp && hp.value) return; // ô bẫy chống spam
      var name = form.querySelector("[name=ho_ten]");
      var phone = form.querySelector("[name=so_dien_thoai]");
      var error = form.querySelector(".form-error");
      var success = form.querySelector(".form-success");
      var phoneOk = /^0\d{9,10}$/.test(((phone.value || "").replace(/[\s.\-]/g, "")));
      if (!name.value.trim() || !phoneOk) {
        if (error) {
          error.style.display = "block";
          error.textContent = !name.value.trim()
            ? "Anh chị vui lòng nhập họ tên."
            : "Số điện thoại chưa hợp lệ (bắt đầu bằng 0, gồm 10–11 số).";
        }
        if (success) success.style.display = "none";
        return;
      }
      if (error) error.style.display = "none";
      var okMsg = form.getAttribute("data-success") ||
        "Đã ghi nhận thông tin (DEMO — form MVP chưa nối backend lưu dữ liệu thật, xem project/backlog.md REQ-006).";
      if (!NTG.enabled()) { // chưa cấu hình nơi nhận Lead: giữ hành vi demo cũ
        if (success) { success.style.display = "block"; success.textContent = okMsg; }
        form.reset();
        openFile(form, success, okMsg);
        return;
      }
      // Đã nối Google Sheets: chỉ báo thành công khi nơi nhận xác nhận đã lưu.
      okMsg = okMsg.replace(/\s*\((Bản thử nghiệm|DEMO)[^)]*\)/i, "");
      var btn = form.querySelector("button[type=submit]");
      var sel = form.querySelector("[name=van_de]");
      var radio = form.querySelector("[name=lien_he]:checked");
      var h1 = document.querySelector("h1");
      var item = Object.assign({
        lead_id: form.getAttribute("data-lead-id") || NTG.newId(),
        ho_ten: name.value.trim(), so_dien_thoai: phone.value.trim(),
        san_pham: sel ? (/^Chọn/.test(sel.value) ? "" : sel.value) : (/\/san-pham\//.test(location.pathname) && h1 ? h1.textContent.trim() : ""),
        noi_dung: (form.querySelector("[name=noi_dung]") || {}).value || "",
        cach_lien_he: radio ? radio.value : "",
        trang_gui_form: location.origin + location.pathname,
        website: hp ? hp.value : ""
      }, NTG.context());
      form.setAttribute("data-lead-id", item.lead_id); // bấm lại khi lỗi vẫn là CÙNG một lead (không tạo trùng)
      var label = btn ? btn.innerHTML : "";
      if (btn) { btn.disabled = true; btn.textContent = "Đang gửi..."; }
      NTG.submit(item).then(function (r) {
        if (btn) { btn.disabled = false; btn.innerHTML = label; }
        if (r.status === "saved") {
          if (success) { success.style.display = "block"; success.textContent = okMsg; }
          if (error) error.style.display = "none";
          form.removeAttribute("data-lead-id");
          form.reset();
          // Sự kiện cho công cụ đo lường (Giai đoạn 2): chỉ sau khi đã lưu thành công, KHÔNG kèm họ tên/SĐT
          NTGT.track("form_submit", { form_name: "tu_van" });
          NTGT.track("generate_lead", { event_id: item.lead_id, lead_product: item.san_pham });
          openFile(form, success, okMsg);
        } else if (r.status === "invalid") {
          if (error) { error.style.display = "block"; error.textContent = "Thông tin chưa hợp lệ, anh chị kiểm tra lại họ tên và số điện thoại."; }
          form.removeAttribute("data-lead-id");
        } else if (form.getAttribute("data-file")) { // mạng chập chờn: vẫn mở tài liệu, thông tin nằm trong hàng đợi và tự gửi lại
          if (error) error.style.display = "none";
          openFile(form, success, "Cẩm nang của chị đây. Nếu chưa thấy mở, chị bấm nút bên dưới nhé.");
        } else { // queued: chưa gửi được -> KHÔNG báo thành công
          if (success) success.style.display = "none";
          if (error) { error.style.display = "block"; error.textContent = "Chưa gửi được do mạng chập chờn. Thông tin đã được giữ trên máy và sẽ tự gửi lại; anh chị cũng có thể bấm Zalo hoặc gọi hotline để được tư vấn ngay."; }
        }
      });
    });
  });

  // Form tặng tài liệu (data-file): gửi xong thì mở file luôn, kèm nút bấm phòng khi trình duyệt không tự mở.
  function openFile(form, box, msg) {
    var url = form.getAttribute("data-file");
    if (!url || !box) return;
    var link = document.createElement("a");
    link.href = url;
    link.className = "btn btn-primary btn-block";
    link.style.marginTop = "10px";
    link.textContent = "Mở cẩm nang";
    box.textContent = msg;
    box.appendChild(link);
    box.style.display = "block";
    setTimeout(function () { window.location.assign(url); }, 900);
  }

  // Ô "Video khách hàng" ở cột trái trang sản phẩm
  document.querySelectorAll(".video-embed-tile").forEach(function (t) {
    t.addEventListener("click", function () { openVideo(t.getAttribute("data-video-id")); });
  });

  // Video khách hàng: bấm vào thumbnail -> phát ngay tại trang (không chuyển sang YouTube).
  document.querySelectorAll(".video-embed").forEach(function (el) {
    el.addEventListener("click", function () {
      var videoId = el.getAttribute("data-video-id");
      if (!videoId) return;
      if (el.hasAttribute("data-modal")) { openVideo(videoId); return; }
      var iframe = document.createElement("iframe");
      iframe.src = "https://www.youtube-nocookie.com/embed/" + videoId + "?autoplay=1";
      iframe.width = "100%";
      iframe.height = "100%";
      iframe.style.position = "absolute";
      iframe.style.top = "0";
      iframe.style.left = "0";
      iframe.style.width = "100%";
      iframe.style.height = "100%";
      iframe.style.border = "0";
      iframe.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture";
      iframe.allowFullscreen = true;
      el.innerHTML = "";
      el.appendChild(iframe);
    });
  });

  // Nút "Xem thêm": đếm số video đang ẩn, hiện ra khi bấm (không ghi cứng con số).
  document.querySelectorAll(".btn-see-more").forEach(function (btn) {
    var group = document.getElementById(btn.getAttribute("data-target"));
    if (!group) return;
    var count = group.children.length;
    btn.textContent = "Xem thêm " + count + " video";
    btn.addEventListener("click", function () {
      group.hidden = false;
      btn.remove();
    });
  });
});
