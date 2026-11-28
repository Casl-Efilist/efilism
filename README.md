# Сайт об эфилизме

Философский сайт, созданный на Docusaurus.

## Быстрый старт

```bash
cd efilism-site
npm install
npm start
```

Сайт откроется на http://localhost:3000

## Структура

См. `docs/` и `sidebars.js`.

## Деплой (бесплатно)

### Вариант 1: GitHub Pages
1. Создай репозиторий на GitHub
2. Запушь код
3. В `docusaurus.config.js` укажи `organizationName` и `projectName`
4. `npm run deploy`

### Вариант 2: Vercel / Netlify
- Подключи репозиторий
- Build command: `npm run build`
- Output directory: `build`
- Всё бесплатно для публичных проектов

## Как добавлять контент

Просто создавай `.md` файлы в папках `docs/` и обновляй `sidebars.js`.
