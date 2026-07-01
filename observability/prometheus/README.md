# Prometheus

Prometheus отвечает за сбор и хранение метрик backend.

## Что настроено на этом этапе

Добавлен scrape job `online-shop-backend`, который будет читать метрики backend по адресу:

```text
http://host.docker.internal:3000/metrics
```

Такой адрес нужен потому, что Prometheus запускается внутри Docker, а backend сейчас запускается локально на хост-машине через `npm run dev`.

## Labels

Для локального backend target добавлены labels:

```text
service="online-shop-backend"
env="local"
```

Эти labels нужны, чтобы в будущем dashboard можно было разделять локальное и production-окружение.

## Проверка

После будущего этапа с добавлением backend endpoint `/metrics` можно будет проверить target:

```text
http://localhost:9090/targets
```

Ожидаемое состояние target:

```text
UP
```

На текущем этапе target может быть `DOWN`, потому что backend endpoint `/metrics` ещё не реализован.

## Путь к production

В production сохраняем идею `/metrics`, но collector будет другим: Grafana Cloud Agent/Alloy, отдельный Prometheus или другой сервис, который сможет обращаться к backend на Render.
