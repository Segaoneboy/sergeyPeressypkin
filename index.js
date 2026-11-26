/* Порядок работы сайта: без зависимостей и сборки. */

(function () {
  "use strict";

  // Текущий год в подвале
  var year = document.getElementById("year");
  if (year) year.textContent = String(new Date().getFullYear());

  // Плавное появление карточек проектов при скролле
  var revealItems = document.querySelectorAll(".reveal");
  var prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (!revealItems.length) return;

  if (prefersReduced || !("IntersectionObserver" in window)) {
    revealItems.forEach(function (el) {
      el.classList.add("is-visible");
    });
    return;
  }

  var observer = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      });
    },
    { rootMargin: "0px 0px -10% 0px", threshold: 0.12 }
  );

  revealItems.forEach(function (el) {
    observer.observe(el);
  });
})();
