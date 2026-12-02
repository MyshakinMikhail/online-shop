# Observability backend

Слой backend для технических метрик и будущего логирования.

## Что добавлено к этапу 4

- Конфиг `serviceName` и `env`.
- Prometheus registry.
- Default Node.js/process metrics через `prom-client`.
- Endpoint `GET /metrics` вне `/api`.
- HTTP-метрики Express-запросов.

## Endpoint

```text
GET /metrics
```

Endpoint находится вне `/api`, потому что он нужен не frontend-сервисам, а Prometheus.

## Метрики

Default metrics получают prefix:

```text
online_shop_backend_
```

Custom HTTP metrics:

```text
online_shop_backend_http_requests_total
online_shop_backend_http_request_duration_seconds
```

HTTP labels:

```text
method
route
status_code
```

Общие labels:

```text
service="online-shop-backend"
env="local"
```

В production `env` нужно будет задавать через переменную окружения:

```text
APP_ENV=production
```

## Важно

`/metrics` исключён из HTTP business metrics, чтобы scrape-запросы Prometheus не искажали request
rate и latency API.

## Следующий этап

На этапе 5 будет добавлен локальный Loki config для хранения логов.
