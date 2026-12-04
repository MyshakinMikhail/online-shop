import cors from "cors";
import express from "express";
import { metricsMiddleware } from "./middlewares/metricsMiddleware";
import "./models";
import { getMetrics, getMetricsContentType } from "./observability";
import router from "./routers";

export const app = express();

app.use(express.json());
app.use(metricsMiddleware);

app.use(
	cors({
		origin: [process.env.CLIENT_URL!, "http://localhost:5173"],
		methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
		allowedHeaders: ["Content-Type", "Authorization"],
	})
);

app.get("/metrics", async (_req, res) => {
	res.set("Content-Type", getMetricsContentType());
	res.send(await getMetrics());
});

app.use("/api", router);
