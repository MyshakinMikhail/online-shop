# Observability backend

Слой backend для технических метрик и будущего логирования.

## Что добавлено на этапе 3

- Конфиг `serviceName` и `env`.
- Prometheus registry.
- Default Node.js/process metrics через `prom-client`.
- Endpoint `GET /metrics` в backend.

## Endpoint

```text
GET /metrics
```

Endpoint находится вне `/api`, потому что он нужен не frontend-сервисам, а Prometheus.

## Labels

Все метрики получают общие labels:

```text
service="online-shop-backend"
env="local"
```

В production `env` нужно будет задавать через переменную окружения:

```text
APP_ENV=production
```

## Следующий этап

На этапе 4 будут добавлены HTTP-метрики Express-запросов:

- request counter;
- request duration histogram;
- labels `method`, `route`, `status_code`.
