// NTG MVP — JS thuần, không framework.
document.addEventListener("DOMContentLoaded", function () {
  // Toggle menu mobile
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.querySelector("nav.main-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      nav.classList.toggle("open");
    });
  }


  // Tìm kiếm nhanh trong header (danh sách trang/bài viết, không cần backend)
  var INDEX = [
    ["san-pham/g-fiber-complex.html", "Bột hỗn hợp rau xanh G-Fiber Complex", "chất xơ inulin vỏ hạt mã đề rau xanh fiber"],
    ["san-pham/tra-thao-moc.html", "Trà thảo mộc Trà Giang (túi lọc)", "trà thảo mộc lá sen phan tả diệp tối"],
    ["san-pham/jumstart.html", "Nước uống thảo mộc hỗn hợp JUMSTART", "jumstart nước uống hồng sâm bứa"],
    ["blog/bot-nua-chen-com-can-van-dung-yen.html", "Bớt nửa chén cơm, đi bộ thêm nửa tiếng mà cân vẫn đứng yên", "combo chất xơ trà thảo mộc giảm cân mỡ cơ ruột"],
    ["blog/huong-dan-su-dung-combo-tra-giang.html", "Hướng dẫn sử dụng chi tiết bộ 3 thải độc và hỗ trợ vóc dáng", "combo hướng dẫn cách dùng pha jumstart g-fiber trà thảo mộc túi lọc"],
    ["blog/san-pham-co-an-toan-co-tac-dung-phu-khong.html", "Sản phẩm Trà Giang có an toàn không, cơ chế ra sao?", "an toàn tác dụng phụ thuốc giảm cân trôi nổi đi ngoài cơ chế bác sĩ"],
    ["blog/la-sen-va-tra-thao-moc.html", "Bí quyết nhẹ bụng từ lá sen sau bữa tối", "lá sen trà thảo mộc bữa tối giảm cân"],
    ["blog/chat-xo-yen-mach-va-vo-hat-ma-de.html", "Bổ sung chất xơ cho người bận rộn: yến mạch và vỏ hạt mã đề", "chất xơ yến mạch mã đề fiber"],
    ["san-pham.html", "Sản phẩm", "bột rau xanh g-fiber trà thảo mộc nước uống jumstart combo"],
    ["cau-chuyen-khach-hang.html", "Câu chuyện khách hàng", "phản hồi feedback video khách hàng"],
    ["gioi-thieu.html", "Nguyễn Trà Giang là ai", "giới thiệu trà giang"],
    ["chat-luong.html", "Thông tin chất lượng", "chất lượng công bố nhãn thành phần"],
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


  // ===== Xem giấy tờ công bố (lightbox có nút trước/sau) =====
  (function () {
    var tiles = document.querySelectorAll("[data-gallery]");
    if (!tiles.length) return;
    var groups = {};
    tiles.forEach(function (t) {
      var g = t.getAttribute("data-gallery");
      var im = t.querySelector("img");
      if (!groups[g]) groups[g] = [];
      var idx = parseInt(t.getAttribute("data-index"), 10);
      if (im && !isNaN(idx) && (t.classList.contains("doc-card"))) groups[g][idx] = { src: im.getAttribute("src"), cap: im.getAttribute("alt") || "" };
    });
    var box, imgEl, capEl, cntEl, cur = [], pos = 0;
    function show() {
      var it = cur[pos]; if (!it) return;
      imgEl.src = it.src; imgEl.alt = it.cap; capEl.textContent = it.cap; cntEl.textContent = (pos + 1) + " / " + cur.length;
    }
    function build() {
      box = document.createElement("div");
      box.className = "img-lightbox";
      box.innerHTML = '<button class="il-close" aria-label="Đóng">&times;</button><button class="il-nav il-prev" aria-label="Ảnh trước">&#8249;</button><figure><img alt="" /><figcaption><span class="il-cap"></span> <span class="il-cnt"></span></figcaption></figure><button class="il-nav il-next" aria-label="Ảnh sau">&#8250;</button>';
      document.body.appendChild(box);
      imgEl = box.querySelector("img"); capEl = box.querySelector(".il-cap"); cntEl = box.querySelector(".il-cnt");
      var close = function () { box.classList.remove("open"); document.body.style.overflow = ""; };
      var step = function (d) { pos = (pos + d + cur.length) % cur.length; show(); };
      box.addEventListener("click", function (e) {
        if (e.target === box || e.target.classList.contains("il-close")) close();
        else if (e.target.classList.contains("il-prev")) step(-1);
        else if (e.target.classList.contains("il-next")) step(1);
      });
      document.addEventListener("keydown", function (e) {
        if (!box.classList.contains("open")) return;
        if (e.key === "Escape") close(); else if (e.key === "ArrowLeft") step(-1); else if (e.key === "ArrowRight") step(1);
      });
    }
    tiles.forEach(function (t) {
      t.addEventListener("click", function () {
        var g = groups[t.getAttribute("data-gallery")];
        if (!g || !g.length) return;
        if (!box) build();
        cur = g.filter(Boolean);
        pos = Math.max(0, parseInt(t.getAttribute("data-index"), 10) || 0);
        if (pos >= cur.length) pos = 0;
        show(); box.classList.add("open"); document.body.style.overflow = "hidden";
      });
    });
  })();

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
      if (success) {
        success.style.display = "block";
        success.textContent = form.getAttribute("data-success") ||
          "Đã ghi nhận thông tin (DEMO — form MVP chưa nối backend lưu dữ liệu thật, xem project/backlog.md REQ-006).";
      }
      form.reset();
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
