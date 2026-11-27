(function () {
  function closeAll() {
    document.querySelectorAll(".popover-overlay.is-open").forEach(function (el) {
      el.classList.remove("is-open");
    });
  }

  function open(id) {
    closeAll();
    var el = document.getElementById(id);
    if (el) el.classList.add("is-open");
  }

  document.addEventListener("DOMContentLoaded", function () {
    document.querySelectorAll("[data-popover-target]").forEach(function (link) {
      link.addEventListener("click", function (e) {
        e.preventDefault();
        open(link.getAttribute("data-popover-target"));
      });
    });

    document.querySelectorAll("[data-popover-close]").forEach(function (btn) {
      btn.addEventListener("click", function (e) {
        e.preventDefault();
        closeAll();
      });
    });

    document.querySelectorAll(".popover-overlay").forEach(function (overlay) {
      overlay.addEventListener("click", function (e) {
        if (e.target === overlay) closeAll();
      });
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") closeAll();
    });
  });
})();
