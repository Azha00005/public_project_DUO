#  Сборка Фронтенда (React)
FROM node:20-alpine as builder

WORKDIR /app

# Копируем package.json из webFrontend/
COPY webFrontend/package*.json ./

# Устанавливаем зависимости
RUN npm install

# Копируем остальной код фронтенда
COPY webFrontend/ .

# Собираем статические файлы
RUN npm run build

#  Сборка Бэкенда (FastAPI) 
FROM python:3.12-slim as final

WORKDIR /app

# Устанавливаем Poetry
RUN pip install poetry

# Устанавливаем зависимости бэкенда
COPY webBackend/pyproject.toml webBackend/poetry.lock ./
# Добавляем Gunicorn для production-запуска
RUN poetry config virtualenvs.create false && \
    poetry install --no-root --no-interaction --no-ansi && \
    poetry add gunicorn

# Копируем код бэкенда
COPY webBackend/ .

COPY --from=builder /app/dist /app/static

# Открываем порт 8000
EXPOSE 8000

# Команда для запуска (Gunicorn + Uvicorn)
CMD ["gunicorn", "-k", "uvicorn.workers.UvicornWorker", "-w", "2", "-b", "0.0.0.0:8000", "main:app"]