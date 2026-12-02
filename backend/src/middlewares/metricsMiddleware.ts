import type { NextFunction, Request, Response } from "express";
import { httpRequestDurationSeconds, httpRequestsTotal } from "../observability/metrics";

const getRouteLabel = (req: Request) => {
	if (req.route?.path) {
		return `${req.baseUrl}${req.route.path}`;
	}

	return req.path;
};

export const metricsMiddleware = (req: Request, res: Response, next: NextFunction) => {
	if (req.path === "/metrics") {
		next();
		return;
	}

	const startTime = process.hrtime.bigint();

	res.on("finish", () => {
		const durationInSeconds = Number(process.hrtime.bigint() - startTime) / 1_000_000_000;
		const labels = {
			method: req.method,
			route: getRouteLabel(req),
			status_code: res.statusCode.toString(),
		};

		httpRequestsTotal.inc(labels);
		httpRequestDurationSeconds.observe(labels, durationInSeconds);
	});

	next();
};
