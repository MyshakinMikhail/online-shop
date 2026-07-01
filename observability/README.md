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

Сейчас выполнен только первый этап: создан базовый Docker-каркас. Сервисы объявлены в `docker-compose.yml`, но рабочие конфиги Prometheus, Loki, Promtail и provisioning Grafana ещё не подключены.

На следующих этапах будут добавлены:

- scrape-конфиг Prometheus для backend `/metrics`;
- backend endpoint `/metrics`;
- JSON-логирование backend;
- конфиги Loki и Promtail;
- datasources и dashboards для Grafana.

## Важно

Не считай этот стек полностью рабочим до завершения следующих этапов. На первом этапе проверяется только валидность `docker compose config`.
