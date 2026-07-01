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

export const getMetricsContentType = () => metricsRegistry.contentType;

export const getMetrics = async () => metricsRegistry.metrics();
