/* Слайдер портфолио без зависимостей.
   Данные проектов — ниже; разметка и картинки подставляются скриптом. */

(function () {
  "use strict";

  var projects = [
    {
      name: "SolV",
      meta: "2026 · dApp на Solana",
      desc:
        "Инфраструктура подарочных сертификатов на Solana: программа на Anchor с escrow-хранилищем " +
        "и атомарным погашением, клиент на Next.js с входом через Privy. CI на каждый пуш, программа в devnet.",
      stack: ["Anchor", "Rust", "Next.js", "web3.js"],
      links: [
        { label: "Демо", href: "https://solv-taupe.vercel.app" },
        { label: "Код", href: "https://github.com/Segaoneboy/SolV" }
      ],
      images: [
        { src: "assets/images/solv.webp", alt: "Лендинг SolV: «Сертификаты как надо» на тёмном фоне" },
        { src: "assets/images/solv-2.webp", alt: "SolV: экран «Мои активы» с подключённым кошельком" },
        { src: "assets/images/solv-3.webp", alt: "SolV: каталог ваучеров маркетплейса" }
      ]
    },
    {
      name: "Cllario",
      meta: "2026 · fullstack, AI",
      desc:
        "AI-платформа персональных планов развития: API на Express с Prisma и PostgreSQL, JWT " +
        "с access и refresh в httpOnly-cookie, генерация планов через Gemini, интерфейс на Next.js.",
      stack: ["Next.js", "Express", "Prisma", "JWT"],
      links: [
        { label: "Демо", href: "https://cllario-front.vercel.app" },
        { label: "API", href: "https://github.com/Segaoneboy/cllario-back" }
      ],
      images: [
        { src: "assets/images/cllario.webp", alt: "Лендинг Cllario: AI-платформа индивидуальных планов развития" }
      ]
    },
    {
      name: "Runforge",
      meta: "2026 · интерфейс дашборда",
      desc:
        "Экран мониторинга запусков AI-агентов: фильтры, поиск и сортировка живут в URL, панель деталей " +
        "с логами, клавиатурная навигация и 6 интеграционных тестов на Vitest.",
      stack: ["React 19", "TypeScript", "Vite", "Vitest"],
      links: [{ label: "Демо", href: "https://runforge-ochre.vercel.app" }],
      images: [
        { src: "assets/images/runforge.webp", alt: "Runforge: таблица запусков агентов со статусами и фильтрами" }
      ]
    },
    {
      name: "DashLyt",
      meta: "2026 · командный проект",
      desc:
        "Аналитические дашборды для проектных команд: роли, разграничение доступа, графики Chart.js. " +
        "В проекте на двоих я был тимлидом и отвечал за бэкенд.",
      stack: ["Next.js", "Express", "Chart.js", "RBAC"],
      links: [
        { label: "Демо", href: "https://dashlyt-frontend.vercel.app" },
        { label: "Код", href: "https://github.com/Segaoneboy/dashlyt-frontend" }
      ],
      images: [
        { src: "assets/images/dashlyt.webp", alt: "DashLyt: лендинг «Управляйте, анализируйте и решайте»" },
        { src: "assets/images/dashlyt-2.webp", alt: "DashLyt: интерфейс дашборда проекта" }
      ]
    },
    {
      name: "Blank Coffee Bar",
      meta: "2025 · лендинг",
      desc:
        "Лендинг кофейни: крупная типографика, сетка и анимации на чистом CSS и JavaScript — " +
        "без конструкторов и готовых библиотек.",
      stack: ["HTML", "CSS", "JavaScript"],
      links: [{ label: "Демо", href: "https://segaoneboy.github.io/blank-coffee-bar/" }],
      images: [
        { src: "assets/images/cafe.webp", alt: "Blank Coffee Bar: первый экран с крупной типографикой" }
      ]
    }
  ];

  var preview = document.getElementById("slider-preview");
  var thumbsBox = document.getElementById("slider-thumbs");
  var nameEl = document.getElementById("caption-name");
  var metaEl = document.getElementById("caption-meta");
  var descEl = document.getElementById("caption-desc");
  var stackEl = document.getElementById("caption-stack");
  var linksEl = document.getElementById("caption-links");
  var slider = document.querySelector(".slider");
  var arrows = document.querySelectorAll(".slider-arrow");

  if (!preview || !thumbsBox) return;

  var current = 0;
  var thumbButtons = [];

  function preload(index) {
    var project = projects[(index + projects.length) % projects.length];
    var img = new Image();
    img.src = project.images[0].src;
  }

  function show(index, animate) {
    current = ((index % projects.length) + projects.length) % projects.length;
    var project = projects[current];

    function apply() {
      preview.src = project.images[0].src;
      preview.alt = project.images[0].alt;

      nameEl.textContent = project.name;
      metaEl.textContent = project.meta;
      descEl.textContent = project.desc;

      stackEl.textContent = "";
      project.stack.forEach(function (tech) {
        var li = document.createElement("li");
        li.textContent = tech;
        stackEl.appendChild(li);
      });

      linksEl.textContent = "";
      project.links.forEach(function (link) {
        var a = document.createElement("a");
        a.href = link.href;
        a.textContent = link.label + " →";
        a.target = "_blank";
        a.rel = "noopener";
        linksEl.appendChild(a);
      });

      thumbButtons.forEach(function (btn, i) {
        var isCurrent = i === current;
        btn.classList.toggle("is-current", isCurrent);
        if (isCurrent) {
          btn.setAttribute("aria-current", "true");
        } else {
          btn.removeAttribute("aria-current");
        }
      });

      preview.classList.remove("is-swapping");
    }

    if (animate) {
      preview.classList.add("is-swapping");
      window.setTimeout(apply, 150);
    } else {
      apply();
    }

    preload(current + 1);
  }

  projects.forEach(function (project, index) {
    var btn = document.createElement("button");
    btn.type = "button";
    btn.className = "slider-thumb";
    btn.setAttribute("aria-label", "Показать проект " + project.name);

    var img = document.createElement("img");
    img.src = project.images[0].src;
    img.alt = "";
    img.loading = index === 0 ? "eager" : "lazy";
    img.width = 320;
    img.height = 200;

    btn.appendChild(img);
    btn.addEventListener("click", function () {
      show(index, true);
    });

    thumbsBox.appendChild(btn);
    thumbButtons.push(btn);
  });

  arrows.forEach(function (button) {
    button.addEventListener("click", function () {
      show(current + Number(button.dataset.dir), true);
    });
  });

  if (slider) {
    slider.addEventListener("keydown", function (event) {
      if (event.key === "ArrowDown" || event.key === "ArrowRight") {
        event.preventDefault();
        show(current + 1, true);
      } else if (event.key === "ArrowUp" || event.key === "ArrowLeft") {
        event.preventDefault();
        show(current - 1, true);
      }
    });

    // свайп на тач-устройствах
    var startX = null;
    slider.addEventListener(
      "touchstart",
      function (event) {
        startX = event.changedTouches[0].clientX;
      },
      { passive: true }
    );
    slider.addEventListener(
      "touchend",
      function (event) {
        if (startX === null) return;
        var delta = event.changedTouches[0].clientX - startX;
        startX = null;
        if (Math.abs(delta) < 40) return;
        show(current + (delta < 0 ? 1 : -1), true);
      },
      { passive: true }
    );
  }

  show(0, false);

  var year = document.getElementById("year");
  if (year) year.textContent = String(new Date().getFullYear());
})();
