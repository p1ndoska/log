# Log

Пустой full stack проект со стеком как в aero:

- **frontend** — React 19 + TypeScript + Vite + Tailwind CSS 4 + Redux Toolkit (RTK Query) + React Router, раздаётся через Nginx
- **backend** — Node.js + Express + Prisma
- **БД** — PostgreSQL 15
- Docker Compose

## Порты

| Сервис | Порт на хосте |
|---|---|
| Frontend (nginx) | 8084 |
| Backend (Express) | 3003 |
| PostgreSQL | 5436 |

Меняются в `.env`.

## Запуск

```
copy .env.example .env
docker-compose up -d --build
```

- http://localhost:8084 — сайт
- http://localhost:3003/api/health — проверка backend и БД

npm в Docker собирает с выключенным strict-ssl и повторами загрузок (корпоративная TLS-инспекция).

**Если npm все равно не проходит:** `download-prebuilt.bat` — сайт берется готовым из `frontend/dist`, пакеты backend скачиваются из [релиза images](https://github.com/p1ndoska/log/releases/tag/images), сборка идет без сети. После изменений в коде (в облаке): `scripts/make-prebuilt.sh`, закоммитить `frontend/dist` и `prebuilt.txt`, новый архив загрузить в релиз `images`.

## Вход

При первом запуске создаётся пользователь из `.env` (`INITIAL_ADMIN_EMAIL` / `INITIAL_ADMIN_PASSWORD`, по умолчанию `admin@log.local` / `admin123`). При первом входе система требует сменить пароль (минимум 8 символов, заглавная и строчная латинские буквы, цифра).

Движки Prisma и корпоративные сертификаты — см. `backend/prisma-engines/README.txt` и `backend/certs/README.txt`.
