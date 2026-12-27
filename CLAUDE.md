# CLAUDE.md — сайт Sofa Sapphire

Отвечай на русском. Полное описание проекта — `README.md`; здесь — короткая карта.
Открывай только нужный файл из таблицы, не сканируй проект целиком.

## Куда идти за чем

| Задача                            | Файл                                                                                                                                    |
| --------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------- |
| Контакты, имя, меню               | `src/data/site.ts`                                                                                                                      |
| Виды съёмки                       | `src/data/categories.json` (админка → «Настройки сайта»)                                                                                |
| Отзывы                            | `src/data/reviews.json` (админка → «Настройки сайта»)                                                                                   |
| Тексты блоков главной             | `src/data/pages/home/<блок>.json` (админка → «Главная страница»)                                                                        |
| Надпись на первом экране (баннер) | `src/data/pages/home/hero.json` (админка → «Главная страница → Баннер»), вёрстка — `components/home/HeroSlider.astro`                   |
| Слайды первого экрана             | `src/content/slides/<slug>/index.md` + фото (админка → «Слайдер на главной»)                                                            |
| Живая плёнка на главной           | `src/data/pages/home/film.json`, фото — `src/assets/home/film-*`, вёрстка — `components/home/Film.astro`                                |
| Портрет в «Обо мне»               | `about.json` → поле `photo` (админка → «Главная страница → Обо мне»), файлы — `src/assets/home/`                                        |
| Страница «Обо мне»                | тексты — `src/data/pages/about/<блок>.json`, фото — `src/assets/about/`, вёрстка — `components/about/` (админка → «Страница „Обо мне“») |
| Страница «Цены»                   | тексты — `src/data/pages/prices/<блок>.json`, вёрстка — `components/prices/` (админка → «Страница „Цены“»)                              |
| Страница «Сертификат»             | тексты — `src/data/pages/certificate/<блок>.json`, вёрстка — `components/certificate/`                                                  |
| Страница «Контакты», заявка       | тексты — `src/data/pages/contacts/<блок>.json`, вёрстка — `components/contacts/`, логика — `src/scripts/request-form.ts`                |
| Блок «Давайте снимем ваш момент»  | `src/data/blocks/contact-cta.json` (админка → «Общие блоки»)                                                                            |
| Съёмка: текст, обложка, фото      | `src/content/shoots/<slug>/index.md`; схема — `src/content/schemas/shoots.ts`                                                           |
| Раздел админки                    | `public/admin/collections/<раздел>.yml`, подключение — `admin/index.html`                                                               |
| Цвета, шрифты, размеры            | `src/styles/tokens.css`                                                                                                                 |
| Вёрстка блока главной             | `src/components/home/<Блок>.astro`                                                                                                      |
| Порядок блоков главной            | `src/pages/index.astro`                                                                                                                 |
| «Портфолио» (все съёмки + фильтр) | `src/pages/portfolio.astro`, сетка — `components/portfolio/ShootGrid.astro`                                                             |
| Галерея съёмки                    | `components/portfolio/Gallery.astro`, раскладка — `src/lib/masonry.ts`                                                                  |
| Поведение в браузере              | `src/scripts/<функция>.ts` (по файлу на функцию)                                                                                        |

## Структура: маленькие файлы по смыслу

Правило для любого нового блока, страницы или записи:

- **Тексты блока** — отдельный JSON: `src/data/pages/<страница>/<блок>.json`;
  общий для нескольких страниц — `src/data/blocks/<блок>.json`. Не в разметке.
- **Типы и фото страницы** — `src/data/pages/<страница>/index.ts` (реэкспорт JSON + импорт картинок).
- **Вёрстка** — `src/components/<страница>/<Блок>.astro`, только разметка и scoped-стили.
- **Логика в браузере** — `src/scripts/<функция>.ts`, в компоненте только `import`.
- **Коллекция записей** (много однотипных записей с фото) — схема в `src/content/schemas/<коллекция>.ts`,
  записи — `src/content/<коллекция>/<slug>/index.md` + фото рядом, выборка — `src/lib/<коллекция>.ts`.
- **Раздел админки** — `public/admin/collections/<раздел>.yml` + `<link>` в `admin/index.html`.
  Поля держать в синхроне со схемой/JSON.
- Файл разрастается больше ~150–200 строк или смешивает разные задачи — разбить.

## Соглашения

- Виды съёмки и съёмки меняются из админки — вёрстка не должна зависеть от их числа и названий.
- Удалённый вид не ломает сборку: его съёмки скрываются с предупреждением (`src/lib/shoots.ts`).
- Цвета — только `var(--color-*)` из `tokens.css`. Палитра по умолчанию — B «Ирис и лаванда».
- Стили — scoped `<style>` в компоненте; глобальное — только в `base.css`.
- Импорты через `@/`. Slug-и — латиница, нижний регистр, дефисы.
- Анимация появления: атрибут `data-reveal` (или `data-reveal="fade"` для фото) — стили в
  `styles/motion.css`, логика в `scripts/reveal.ts`. Новым блокам ставить его же.
- Многострочный текст из админки — `components/ui/Lines.astro`, абзацы — `components/ui/Paragraphs.astro`.
- Пропуски «___» в текстах — через `components/ui/Fill.astro` (подсвечиваются жёлтым, пока не заполнены).
- Фото страниц из JSON — через `imageFinder` из `src/lib/images.ts` (glob в `data/pages/<страница>/index.ts`).
- Кавычки в текстах — ёлочки «».
- Перед сдачей: `npm run check` и `npm run build` без ошибок.
- Dev-сервер после переноса файлов/больших правок CSS — перезапускать с очисткой
  `node_modules/.vite` (иначе браузер показывает старые стили или старые пути к фото).

## Дизайн-референс

nadia-vaisse.com (сделан на Vigbo): шапка-пропись по центру поверх фото, Cormorant 300 заглавными,
Jost 15px, слайдер с плавной сменой, галерея-masonry. Логотип — Great Vibes «Sofa Sapphire».
