# sergeyPeressypkin — сайт-визитка

Статический одностраничник: HTML + CSS + минимум JS, без сборки и зависимостей.
Позиционирование — **fullstack-разработчик**: сайты и веб-приложения на React/Next.js,
API на Node.js + PostgreSQL.

**Живая версия:** https://peressypkin.dev *(после подключения домена)*
**Зеркало:** https://segaoneboy.github.io/sergeyPeressypkin/

![Превью сайта](assets/og-cover.png)

---

## Что внутри

| Файл | Назначение |
|---|---|
| `index.html` | вся разметка страницы, meta/OG, JSON-LD `Person` |
| `index.css` | стили, дизайн-токены в `:root`, адаптив от 360px |
| `index.js` | текущий год + появление карточек при скролле (IntersectionObserver) |
| `favicon.svg` | иконка сайта |
| `robots.txt` | индексация + ссылка на sitemap |
| `sitemap.xml` | карта сайта (одна страница) |
| `assets/fonts/inter-var.woff2` | Inter, переменный, подмножество Latin + Cyrillic (~107 КБ) |
| `assets/images/*.webp` | скриншоты проектов 1200×750 |
| `assets/og-cover.png` | картинка превью 1200×630 для соцсетей и мессенджеров |

Никаких `node_modules`, сборки и бэкенда: открывается двойным кликом по `index.html`.

## Локальный запуск

```bash
# любой статический сервер, например:
python -m http.server 5173
# затем http://localhost:5173
```

## Деплой

### Вариант 1 — GitHub Pages (бесплатно, домен бесплатно с HTTPS)

1. `Settings` → `Pages` → `Source: Deploy from a branch` → ветка `main`, папка `/ (root)`.
2. Через минуту сайт доступен на `https://segaoneboy.github.io/sergeyPeressypkin/`.
3. Свой домен: `Settings` → `Pages` → `Custom domain` → `peressypkin.dev`,
   затем в DNS у регистратора:

   | Тип | Имя | Значение |
   |---|---|---|
   | A | `@` | `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153` |
   | CNAME | `www` | `segaoneboy.github.io` |

4. Включить `Enforce HTTPS` (сертификат выпускается автоматически).
5. В репозитории появится файл `CNAME` — это нормально, его создаёт GitHub.

### Вариант 2 — Vercel (проще, но свой домен подключается так же)

`Add New Project` → импорт репозитория → Framework preset: `Other` → Deploy.
Домен добавляется в `Settings` → `Domains`.

## Что поменять при смене домена

Если домен будет не `peressypkin.dev`, заменить его в трёх местах:
`index.html` (canonical, `og:url`, `og:image`, `twitter:image`, JSON-LD) и `robots.txt` (sitemap).

## Дальше можно добавить

- [ ] `sitemap.xml` (одна страница — можно сгенерировать вручную)
- [ ] форму заявки (Formspree / Telegram Bot API через Cloudflare Worker)
- [ ] страницы кейсов (`/work/solv/`, `/work/cllario/`) с описанием задачи и результата
- [ ] английскую версию (`/en/`) для Upwork
- [ ] аналитику (Plausible или Umami, без cookie-баннера)

## Лицензия

Код сайта — MIT. Тексты, скриншоты и изображения — © Сергей Пересыпкин.
