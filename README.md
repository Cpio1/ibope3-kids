# iBópe-3 — сайт детского сада

Лендинг ТОО «iBópe-3»: Next.js 15 (App Router, static export), TypeScript, Tailwind CSS 4, Framer Motion, Lucide.
Два языка (KZ по умолчанию / RU), только светлая тема, без серверной части.

## Быстрый старт

Нужен Node.js 20+ (рекомендуется 22).

```bash
npm ci            # установка зависимостей
npm run dev       # разработка: http://localhost:3000
npm run build     # production-сборка → папка out/
npm run typecheck # проверка TypeScript
npm start         # локальный просмотр готовой папки out/
```

## Где что редактировать

| Что | Файл |
| --- | --- |
| Телефон, WhatsApp, часы, ссылки на карту 2GIS, меню питания, фото «О нас» | `data/kindergarten.ts` |
| Все тексты на казахском и русском | `data/translations.ts` |
| Группы (оформление карточек) | `data/kindergarten.ts` → `groups`, тексты — `translations.ts` → `groups.items` |
| Фотогалерея | `data/gallery.ts` + файлы в `public/images/gallery/` |
| Документы | `data/documents.ts` (+ PDF в `public/documents/`) |

### Добавить фотографии

1. Сожмите фото в **WebP** (≈1600 px по длинной стороне, качество 75–80) — например, на squoosh.app.
2. Положите файлы в `public/images/gallery/`.
3. Добавьте записи в `data/gallery.ts`:

```ts
export const galleryPhotos: GalleryPhoto[] = [
  {
    src: "/images/gallery/playroom.webp",
    width: 1600,
    height: 1200,
    alt: { kk: "Ойын бөлмесі", ru: "Игровая комната" },
  },
];
```

`width`/`height` — реальные размеры файла (нужны, чтобы страница не «прыгала» при загрузке). Пока массив пустой, показывается аккуратное пустое состояние. Компоненты менять не нужно.

### Добавить документы

В `data/documents.ts`:

```ts
export const documents: DocumentItem[] = [
  { id: "charter", type: "gdrive", url: "https://drive.google.com/...", title: { kk: "Жарғы", ru: "Устав" } },
  { id: "license", type: "mailru", url: "https://cloud.mail.ru/public/...", title: { kk: "Лицензия", ru: "Лицензия" } },
  { id: "rules",   type: "pdf",    url: "/documents/rules.pdf",            title: { kk: "Ережелер", ru: "Правила" } },
  { id: "other",   type: "link",   url: "https://example.org/...",         title: { kk: "...", ru: "..." } },
];
```

PDF кладите в `public/documents/`. Все ссылки открываются в новой вкладке с `rel="noopener noreferrer"`.

### Карта 2GIS и меню

В `data/kindergarten.ts`:

- `map2gisUrl` — ссылка на карточку организации в 2GIS (кнопка «Открыть карту 2GIS»). Пока пусто — кнопка открывает поиск адреса в 2GIS.
- `map2gisEmbedUrl` — адрес виджета карты 2GIS (iframe). Когда указан, в разделе «Контакты» появится интерактивная карта.
- `menuUrl` — меню питания: `"/documents/menu.pdf"` или внешняя ссылка. Появится кнопка «Открыть меню».
- `aboutPhoto` — реальное фото для раздела «О нас» (например, `"/images/about.webp"`).

## Публикация на GitHub Pages

1. Создайте репозиторий на GitHub (например, `ibope3-landing`) и загрузите проект:

   ```bash
   git init
   git add .
   git commit -m "Сайт iBópe-3"
   git branch -M main
   git remote add origin https://github.com/USERNAME/ibope3-landing.git
   git push -u origin main
   ```

2. В репозитории откройте **Settings → Pages → Build and deployment → Source** и выберите **GitHub Actions**.
3. Деплой запускается автоматически при каждом push в `main` (workflow `.github/workflows/deploy.yml`).
   Запустить вручную: вкладка **Actions → Deploy to GitHub Pages → Run workflow**.
4. Сайт будет доступен по адресу `https://USERNAME.github.io/ibope3-landing/`.

### basePath

Все пути (картинки, шрифты, CSS, favicon) строятся с учётом `NEXT_PUBLIC_BASE_PATH`:

- в GitHub Actions значение берётся автоматически из настроек Pages (`/имя-репозитория`, а при собственном домене — пусто);
- чтобы задать его вручную, создайте переменную **Settings → Secrets and variables → Actions → Variables → `BASE_PATH`** (например, `/ibope3-landing`, или `/` для корня);
- локально: `NEXT_PUBLIC_BASE_PATH=/ibope3-landing npm run build`.

Для ссылок на файлы из `public/` в коде используйте `assetPath()` из `lib/assetPath.ts`.

### Собственный домен

1. **Settings → Pages → Custom domain** — укажите домен (например, `ibope3.edu.kz`) и включите **Enforce HTTPS**.
2. У регистратора домена добавьте DNS-записи: `CNAME` на `USERNAME.github.io` (для поддомена) или `A`-записи GitHub Pages (для корневого домена).
3. Повторно запустите workflow — basePath станет пустым автоматически.
4. Добавьте переменную `SITE_URL` = `https://ваш-домен` — включатся canonical, sitemap.xml и Open Graph-картинка.

## Обычный (казахстанский) статический хостинг

```bash
NEXT_PUBLIC_SITE_URL=https://ibope3.edu.kz npm run build
```

Загрузите **содержимое** папки `out/` в корневую папку сайта (`public_html`, `www` и т. п.) по FTP или через панель хостинга.
Node.js на сервере не нужен — это обычные HTML/CSS/JS-файлы. basePath по умолчанию пустой, поэтому сайт работает в корне домена.

## SEO

- Заголовок, описание, Open Graph, favicon, `robots.txt` генерируются автоматически.
- `NEXT_PUBLIC_SITE_URL` включает canonical URL, `sitemap.xml` и картинку `og-image.png`. Без него фиктивный домен не указывается.

## Структура

```
app/            layout, страница, стили, robots/sitemap
components/     секции сайта (Header, Hero, About, Groups, Nutrition, Activities, Gallery, Documents, Contacts, Footer)
components/ui/  кнопки, заголовки секций, анимация появления
context/        LanguageContext (KZ/RU, localStorage)
data/           все данные и переводы
hooks/          активная секция, блокировка прокрутки
lib/            assetPath, плавная прокрутка
public/         favicon, изображения, документы
```

## Особенности

- Язык по умолчанию — казахский; меняется только переключателем KZ/RU и сохраняется в `localStorage`. При смене языка страница не перезагружается и позиция прокрутки сохраняется.
- Только светлая тема (`color-scheme: light`), dark-классы не используются.
- Анимации учитывают `prefers-reduced-motion`; на телефонах тяжёлые декоративные анимации отключены.
- Шрифт Nunito (подмножества cyrillic + cyrillic-ext) содержит все казахские буквы: Ә Ғ Қ Ң Ө Ұ Ү Һ І.
