# Observability

Локальный стек мониторинга и логирования для проекта интернет-магазина.

## Сервисы

- Prometheus: хранение и запросы метрик.
- Grafana: интерфейс для метрик, логов и dashboard.
- Loki: хранилище логов.
- Promtail: локальный сборщик логов для Loki.

## Локальные адреса

- Grafana: `http://localhost:3001`
- Prometheus: `http://localhost:9090`
- Loki: `http://localhost:3100`

Данные для входа в Grafana по умолчанию:

```text
admin/admin
```

## Запуск

```powershell
cd observability
docker compose up -d
```

## Остановка

```powershell
cd observability
docker compose down
```

Чтобы удалить локальные volume-данные observability-стека:

```powershell
cd observability
docker compose down -v
```

## Текущий этап

Сейчас выполнен третий этап: backend отдаёт технический endpoint `/metrics`, а Prometheus уже настроен на его сбор.

На следующих этапах будут добавлены:

- HTTP-метрики backend-запросов;
- JSON-логирование backend;
- конфиги Loki и Promtail;
- datasources и dashboards для Grafana.

## Важно

Не считай этот стек полностью рабочим до завершения следующих этапов. На текущем этапе уже можно проверить `GET /metrics` и Prometheus target после запуска backend.
