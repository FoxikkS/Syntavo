# Syntavo

Десктопное приложение для исправления орфографии и стилистики текста через Ollama Cloud.
Бэкенд на Go (Fiber), интерфейс на React, всё упаковано в один `.exe` — Go-сервер
поднимает встроенный HTTP API и открывает нативное окно (WebView2) с фронтендом.

## Структура проекта

```
ai-agent/
  backend/
    cmd/main.go            точка входа: HTTP-сервер + окно WebView2
    controllers/            обработчики HTTP-запросов
    routers/                маршруты Fiber
    agents/ollama/           клиент Ollama Cloud API
    data/prompts/            системные промпты для агентов
  web/                      фронтенд (React + Vite)
    src/                    компоненты, стили, api-клиент
    embed.go                вшивает собранный web/dist в Go-бинарник
  build.bat                 сборка всего проекта одной командой
  dist/                     собранный Syntavo.exe (не хранится в git)
  go.mod / go.sum
```

## Требования

- Go 1.25+
- Node.js 18+ (npm)
- Windows 10/11 с установленным [Microsoft Edge WebView2 Runtime](https://developer.microsoft.com/en-us/microsoft-edge/webview2/) (обычно уже стоит из коробки)

## Быстрый старт (десктопное приложение)

```bat
build.bat
```

Скрипт сам поставит npm-зависимости, соберёт фронтенд и соберёт `dist\Syntavo.exe`.
После этого просто запустите:

```bat
dist\Syntavo.exe
```

Откроется окно приложения — бэкенд и фронтенд уже внутри одного exe, ничего
дополнительно запускать не нужно.

### Сборка вручную (по шагам)

```bat
cd web
npm install
npm run build
cd ..
go build -ldflags="-H=windowsgui" -o dist\Syntavo.exe .\backend\cmd
```

## Разработка веб-версии (без сборки exe)

Для разработки фронтенда с горячей перезагрузкой запускаются отдельно бэкенд
(в «безголовом» режиме, без окна) и Vite dev-сервер.

**1. Бэкенд — только API, на фиксированном порту 3000:**

```bat
go run .\backend\cmd -headless -port 3000
```

**2. Фронтенд — Vite dev-сервер с hot reload:**

```bat
cd web
npm install
npm run dev
```

Vite поднимет сайт на `http://localhost:5173` и сам проксирует запросы
`/redact` на `http://127.0.0.1:3000` (см. `web/vite.config.js`). Откройте адрес
из вывода `npm run dev` в браузере — это и есть «веб-версия» проекта.

Флаги `backend/cmd/main.go`:

| Флаг         | По умолчанию | Назначение                                      |
|--------------|--------------|--------------------------------------------------|
| `-headless`  | `false`      | не открывать окно, поднять только HTTP API       |
| `-port`      | `0`          | порт для API (`0` — ОС сама выберет свободный)   |

## API бэкенда

`POST /redact`

```json
{
  "text": "текст для проверки",
  "apiKey": "ключ Ollama Cloud",
  "model": "gpt-oss:20b",
  "agent": "spelling_agent"
}
```

`agent` — один из:
- `spelling_agent` — исправляет только орфографию/опечатки
- `punctuation_agent` — расставляет и исправляет знаки препинания
- `style_agent` — улучшает стиль, читаемость и выразительность
- `full_redactor_agent` — исправляет ошибки и улучшает стиль

Ответ: `{ "answer": "..." }` или `{ "error": "..." }`.

## Безопасность

API-ключ вводится в самом приложении и хранится только в `localStorage` браузера/WebView —
нигде в коде и файлах проекта его быть не должно. Если тестируете `/redact` вручную
(например, через файл `.http` в VS Code/JetBrains), не коммитьте в него настоящий ключ —
используйте плейсхолдер вроде `YOUR_OLLAMA_CLOUD_API_KEY`.
