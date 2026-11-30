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

  // Lead form: validate client-side, chưa có backend thật (MVP) -> hiển thị thông báo demo.
  var form = document.querySelector("form[data-lead-form]");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var name = form.querySelector("[name=ho_ten]");
      var phone = form.querySelector("[name=so_dien_thoai]");
      var error = form.querySelector(".form-error");
      var success = form.querySelector(".form-success");
      var phoneOk = /^0\d{9,10}$/.test((phone.value || "").trim());

      if (!name.value.trim() || !phoneOk) {
        if (error) {
          error.style.display = "block";
          error.textContent = !name.value.trim()
            ? "Vui lòng nhập họ tên."
            : "Số điện thoại chưa hợp lệ (bắt đầu bằng 0, 10-11 số).";
        }
        if (success) success.style.display = "none";
        return;
      }
      if (error) error.style.display = "none";
      if (success) {
        success.style.display = "block";
        success.textContent =
          "Đã ghi nhận thông tin (DEMO — form MVP chưa nối backend lưu dữ liệu thật, xem project/backlog.md REQ-006).";
      }
      form.reset();
    });
  }
});
