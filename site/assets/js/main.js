// NTG MVP — JS thuần, không framework.
// CMS:CONFIG-BEGIN
var NTG_LEAD_ENDPOINT = "";
// CMS:CONFIG-END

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
document.addEventListener("DOMContentLoaded", function () {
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
          window.dataLayer = window.dataLayer || [];
          window.dataLayer.push({ event: "generate_lead", event_id: item.lead_id, lead_product: item.san_pham, page_url: item.trang_gui_form });
        } else if (r.status === "invalid") {
          if (error) { error.style.display = "block"; error.textContent = "Thông tin chưa hợp lệ, anh chị kiểm tra lại họ tên và số điện thoại."; }
          form.removeAttribute("data-lead-id");
        } else { // queued: chưa gửi được -> KHÔNG báo thành công
          if (success) success.style.display = "none";
          if (error) { error.style.display = "block"; error.textContent = "Chưa gửi được do mạng chập chờn. Thông tin đã được giữ trên máy và sẽ tự gửi lại; anh chị cũng có thể bấm Zalo hoặc gọi hotline để được tư vấn ngay."; }
        }
      });
    });
  });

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
