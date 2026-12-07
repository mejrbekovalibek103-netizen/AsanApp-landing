# AsanApp — лендинг

Статичный сайт (HTML + CSS + JS), без сборки. Язык: EN по умолчанию, RU — кнопкой EN/RU
(или автоматически, если браузер на русском/казахском).

```
index.html      — разметка
style.css       — стили
script.js       — переключатель языка, анимации появления
assets/         — скриншоты (webp), иконки, видео-демо (mp4) и постер
.nojekyll       — чтобы GitHub Pages отдавал файлы как есть
```

## Публикация на GitHub Pages

1. На github.com → **New repository**, имя например `asanapp` (Public).
2. **Add file → Upload files** → перетащите всё содержимое папки `AsanApp-landing`
   (index.html, style.css, script.js, .nojekyll, README.md и папку assets) → **Commit changes**.
3. **Settings → Pages** → Source: *Deploy from a branch*, Branch: `main`, папка `/ (root)` → **Save**.
4. Через 1–2 минуты сайт будет по адресу `https://<ваш-логин>.github.io/asanapp/`.

Эта ссылка постоянная — на неё и делаем QR-код для баннера.

## Когда приложение выйдет в Google Play

В `index.html` найдите комментарий `When the app is published` и замените блок
`<span class="gplay gplay--soon">…</span>` на ссылку `<a href="https://play.google.com/store/apps/details?id=…" class="gplay">…</a>`,
а текст «Coming soon to / Скоро в» — на «Get it on / Доступно в». QR-код менять не нужно.
