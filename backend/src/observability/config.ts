export const observabilityConfig = {
	serviceName: process.env.SERVICE_NAME || "online-shop-backend",
	env: process.env.APP_ENV || process.env.NODE_ENV || "local",
};
