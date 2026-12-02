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

Сейчас выполнен четвёртый этап: backend отдаёт `/metrics`, Prometheus настроен на сбор метрик, а Express-запросы пишутся в HTTP-метрики.

На следующих этапах будут добавлены:

- JSON-логирование backend;
- конфиги Loki и Promtail;
- datasources и dashboards для Grafana.

## Важно

Стек ещё не полностью рабочий как единая система логирования: Loki, Promtail и Grafana provisioning будут подключены на следующих этапах.
