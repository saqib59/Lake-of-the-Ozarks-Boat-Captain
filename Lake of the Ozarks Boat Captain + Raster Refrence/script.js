/* ============================================================
   Lake of the Ozarks Boat Captain — shared scripts (no deps)
   ============================================================ */
(function () {
  "use strict";

  /* ---- Mobile navigation ---- */
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.getElementById("primary-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
    nav.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", function () {
        nav.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  /* ---- FAQ accordion ---- */
  document.querySelectorAll(".faq-item").forEach(function (item) {
    var q = item.querySelector(".faq-q");
    if (!q) return;
    q.addEventListener("click", function () {
      var isOpen = item.classList.contains("open");
      // optional: close siblings for a cleaner accordion
      item.parentElement.querySelectorAll(".faq-item.open").forEach(function (o) {
        if (o !== item) { o.classList.remove("open"); o.querySelector(".faq-q").setAttribute("aria-expanded", "false"); }
      });
      item.classList.toggle("open", !isOpen);
      q.setAttribute("aria-expanded", !isOpen ? "true" : "false");
    });
  });

  /* ---- Generic horizontal slider (cards that overflow on mobile) ---- */
  document.querySelectorAll("[data-slider]").forEach(function (slider) {
    var track = slider.querySelector("[data-track]");
    var prev = slider.querySelector("[data-prev]");
    var next = slider.querySelector("[data-next]");
    if (!track) return;
    function step() { return track.firstElementChild ? track.firstElementChild.offsetWidth + 24 : 300; }
    if (prev) prev.addEventListener("click", function () { track.scrollBy({ left: -step(), behavior: "smooth" }); });
    if (next) next.addEventListener("click", function () { track.scrollBy({ left: step(), behavior: "smooth" }); });
  });

  /* ---- Contact form (no backend): graceful mailto fallback ---- */
  var form = document.getElementById("contact-form");
  if (form) {
    var status = form.querySelector(".form-status");
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (!form.checkValidity()) { form.reportValidity(); return; }
      var data = new FormData(form);
      var body =
        "Name: " + (data.get("name") || "") + "\n" +
        "Email: " + (data.get("email") || "") + "\n" +
        "Phone: " + (data.get("phone") || "") + "\n\n" +
        (data.get("message") || "");
      var href = "mailto:lakeoftheozarksboatcaptain@gmail.com" +
        "?subject=" + encodeURIComponent("Captain booking inquiry — " + (data.get("name") || "")) +
        "&body=" + encodeURIComponent(body);
      window.location.href = href;
      if (status) {
        status.textContent = "Opening your email app… or call/text (573) 677-9677 for the fastest reply.";
        status.style.color = "#496842";
      }
    });
  }
})();
