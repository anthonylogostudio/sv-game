# SV GAME — сайт аренды PlayStation 5

Сайт полностью на русском языке. Главная страница — `index.html`, изображения находятся в `assets/`, обработчик формы — `functions/api/lead.js`.

## Загрузка на GitHub

1. Распакуйте архив на компьютере.
2. В GitHub в репозитории `sv-game` нажмите **Add file → Upload files**.
3. Перетащите на страницу загрузки содержимое папки проекта: `index.html`, папку `assets` и папку `functions`. Можно также загрузить `README.md`.
4. Нажмите **Commit changes**.

Важно: загружайте именно содержимое папки проекта, а не ZIP-архив. Папка `functions` должна лежать в корне репозитория рядом с `index.html`.

## Публикация через Cloudflare Pages

1. В Cloudflare откройте **Workers & Pages → Create application → Pages → Connect to Git**.
2. Выберите GitHub и репозиторий `sv-game`.
3. Framework preset: **None**. Build command оставьте пустым. Build output directory укажите `/`.
4. Создайте проект. Cloudflare Pages опубликует сайт и будет обновлять его после новых коммитов.

## Настройка отправки заявок на email

Форма использует Resend и Cloudflare Pages Function. Для отправки писем нужен API-ключ Resend и подтверждённый домен отправителя. Gmail можно использовать как адрес получателя, но не как отправителя без подтверждения домена.

В Cloudflare Pages откройте Settings → Variables and Secrets и добавьте:
- `RESEND_API_KEY` — API-ключ Resend (секрет).
- `LEADS_TO_EMAIL` — `studiologosmedia@gmail.com`.
- `FROM_EMAIL` — адрес отправителя на подтверждённом в Resend домене, например `SV GAME <leads@ваш-домен.ru>`.

Пока эти параметры не добавлены, сайт будет опубликован, но форма не сможет отправлять письма. На странице появится сообщение, что можно написать через сообщения объявления.

## Изменение данных

Все тексты, цены, адрес и условия редактируются в `index.html`. Фотографии находятся в `assets/`.
