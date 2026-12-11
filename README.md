# POKROV DOTA — v0.4.0

Неофициальная PWA-база по **The Midway of Madness** из Dark Carnival Act II: Cosmic Chaos.

## Изменения v0.4.0
- Новое название приложения: POKROV DOTA.
- Обновлены заголовок, шапка, подпись, PWA manifest и экран версии.
- Добавлен раздел «Сборки» со ссылками на статистику сообщества и справочник режима.
- Добавлены портреты стандартных героев из CDN Dota 2.
- Уточнено, что автоматический сборщик обновляет новости Dota 2, а не игровую базу героев/сувениров/сборок.

## Источники
- Valve: https://www.dota2.com/cosmicchaos
- Midway of Madness Compendium (сторонний): https://midwaymadness.org/
- StatsDota (сторонняя статистика): https://statsdota.com/en/events/balagan-bezumiya

Ростер и начальная подборка сувениров перенесены из предыдущей версии проекта и требуют сверки с актуальным патчем. Неофициальные данные не являются подтверждёнными Valve.

## Автоматические новости
- Workflow: `.github/workflows/update-dota-news.yml`
- Запуск каждые 6 часов (cron UTC) и вручную через Actions.
- Скрипт: `scripts/sync-steam-news.mjs`.
- Результат: `data/steam-news.json`.
- Источник: публичный Steam Web API для Dota 2 (AppID 570).
- Для коммитов workflow требуется Settings → Actions → General → Workflow permissions → Read and write permissions.

## Публикация
Распакуй архив и загрузи содержимое в корень репозитория `Ksg-dots`, заменив одноимённые файлы и добавив новые папки `.github`, `scripts`, `data`. Не загружай ZIP внутрь репозитория как единственный файл. После коммита дождись успешного GitHub Pages deployment.

Адрес GitHub Pages останется прежним: https://ponos21aga-cloud.github.io/Ksg-dots/

## Установка на iPhone
Открой сайт в Safari → Поделиться → На экран «Домой».
