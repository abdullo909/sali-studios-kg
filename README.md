# Sali Studios — запуск в VS Code и публикация на Render

## Локальный запуск

1. Установите Node.js 22 LTS.
2. Откройте папку проекта в VS Code.
3. Откройте терминал VS Code и выполните:

```powershell
npm install
npm run dev:local
```

4. Откройте `http://localhost:3000`.

## Публикация на Render

1. Создайте новый репозиторий GitHub и загрузите в него эту папку.
2. В Render выберите **New → Blueprint**.
3. Подключите созданный репозиторий.
4. Render автоматически прочитает файл `render.yaml`.
5. Нажмите **Deploy Blueprint** и дождитесь статуса **Live**.

Сайт публикуется как бесплатный Static Site. После каждого нового push в ветку
репозитория Render автоматически пересобирает и обновляет сайт.

## Важные команды

```powershell
npm run dev:local
npm run build:render
```

Номер WhatsApp в проекте: `+996 507 037 657`.
