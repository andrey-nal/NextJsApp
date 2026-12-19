# AstraCore: футбольная аналитика

Учебный проект практики: интерфейс футбольной аналитики на Next.js 16, React 19, TypeScript и Tailwind CSS 4.

## Запуск

```powershell
npm install
npm run dev        # http://localhost:3000
```

## Страницы

| Адрес | Что это |
|---|---|
| `/` | Главная страница: показатели, ближайшие матчи, результаты, таблица, график, поиск и фильтры |
| `/?state=loading`, `/?state=error`, `/?state=empty` | Демонстрация состояний загрузки, ошибки и пустой базы |
| `/ui-kit` | Тема и библиотека компонентов |
| `/matches`, `/competitions`, `/teams`, `/statistics`, `/import`, `/settings` | Разделы меню, помечены как «в разработке» |

Главная страница собрана из компонентов UI Kit. Данные берутся из `lib/data.ts`, структура которых повторяет будущую базу, поэтому позже их можно заменить ответом API без переделки страницы. Неготовые разделы явно помечены на странице.

## Документация

[Визуальные референсы, библиотеки и UI-гайд](docs/references-and-libraries.md)

## Тесты

```powershell
npm run test            # unit + функциональные (Vitest)
npm run test:unit       # логика в lib
npm run test:functional # компоненты и страницы (Testing Library)
npm run test:e2e        # сквозные тесты Playwright на собранном приложении
npm run typecheck
npm run build
```

Для e2e используется установленный Microsoft Edge (Chromium) через `channel: "msedge"`. Playwright сам собирает и запускает приложение на порту 3100.
