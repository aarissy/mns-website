// Mobile menu toggle (put this file in /js/main.js)
// Works by keyboard (button is focusable; Escape closes the menu).
// If JavaScript is unavailable, CSS keeps the menu visible.

(function () {
  const toggle = document.querySelector(".nav-toggle");
  const nav = document.getElementById("site-nav");

  if (!toggle || !nav) return;

  function setOpen(open) {
    nav.classList.toggle("is-open", open);
    toggle.setAttribute("aria-expanded", String(open));
    toggle.textContent = open ? "Close" : "Menu";
  }

  toggle.addEventListener("click", function () {
    setOpen(!nav.classList.contains("is-open"));
  });

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && nav.classList.contains("is-open")) {
      setOpen(false);
      toggle.focus();
    }
  });
})();

// News filter (news.html). Without JavaScript all articles stay visible.
(function () {
  var buttons = document.querySelectorAll(".filter-btn");
  var cards = document.querySelectorAll("#news-list [data-category]");
  if (!buttons.length) return;
  buttons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      var f = btn.getAttribute("data-filter");
      buttons.forEach(function (b) {
        var on = b === btn;
        b.classList.toggle("is-active", on);
        b.setAttribute("aria-pressed", String(on));
      });
      cards.forEach(function (c) {
        c.hidden = !(f === "all" || c.getAttribute("data-category") === f);
      });
    });
  });
})();
