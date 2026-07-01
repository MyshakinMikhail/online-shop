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

Сейчас выполнен второй этап: добавлен конфиг Prometheus для будущего сбора backend-метрик. Backend endpoint `/metrics` ещё не реализован, поэтому target Prometheus может быть `DOWN`.

На следующих этапах будут добавлены:

- backend endpoint `/metrics`;
- JSON-логирование backend;
- конфиги Loki и Promtail;
- datasources и dashboards для Grafana.

## Важно

Не считай этот стек полностью рабочим до завершения следующих этапов. На текущем этапе проверяется только валидность `docker compose config` и корректность подключения Prometheus config.
