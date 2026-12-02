import client from "prom-client";
import { observabilityConfig } from "./config";

export const metricsRegistry = new client.Registry();

metricsRegistry.setDefaultLabels({
	service: observabilityConfig.serviceName,
	env: observabilityConfig.env,
});

client.collectDefaultMetrics({
	register: metricsRegistry,
	prefix: "online_shop_backend_",
});

export const httpRequestsTotal = new client.Counter({
	name: "online_shop_backend_http_requests_total",
	help: "Total number of HTTP requests.",
	labelNames: ["method", "route", "status_code"],
	registers: [metricsRegistry],
});

export const httpRequestDurationSeconds = new client.Histogram({
	name: "online_shop_backend_http_request_duration_seconds",
	help: "HTTP request duration in seconds.",
	labelNames: ["method", "route", "status_code"],
	buckets: [0.005, 0.01, 0.025, 0.05, 0.1, 0.25, 0.5, 1, 2.5, 5, 10],
	registers: [metricsRegistry],
});

export const getMetricsContentType = () => metricsRegistry.contentType;

export const getMetrics = async () => metricsRegistry.metrics();
