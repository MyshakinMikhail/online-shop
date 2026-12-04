import dotenv from "dotenv";
import { defineConfig } from "vitest/config";

dotenv.config({ quiet: true });

const testDatabaseUrl = process.env.TEST_DATABASE_URL?.trim();
const testDatabaseName = process.env.TEST_DATABASE_NAME?.trim();
const testDatabaseUser = process.env.TEST_DATABASE_USER?.trim();

if (!testDatabaseUrl || !testDatabaseName || !testDatabaseUser) {
	throw new Error(
		"Set TEST_DATABASE_URL, TEST_DATABASE_NAME and TEST_DATABASE_USER to run Vitest"
	);
}

if (!URL.canParse(testDatabaseUrl)) {
	throw new Error("TEST_DATABASE_URL must be a PostgreSQL connection URL");
}

const testTarget = new URL(testDatabaseUrl);
if (
	!["postgres:", "postgresql:"].includes(testTarget.protocol) ||
	!testTarget.hostname ||
	decodeURIComponent(testTarget.pathname.slice(1)) !== testDatabaseName ||
	decodeURIComponent(testTarget.username) !== testDatabaseUser
) {
	throw new Error("TEST_DATABASE_URL does not match the configured test database and role");
}

if (testTarget.searchParams.has("host") || testTarget.searchParams.has("clientMinMessages")) {
	throw new Error("TEST_DATABASE_URL cannot override the connection host or session SQL");
}

const appDatabaseUrl = process.env.DATABASE_URL?.trim();
if (appDatabaseUrl) {
	if (!URL.canParse(appDatabaseUrl)) {
		throw new Error("DATABASE_URL must be a PostgreSQL connection URL");
	}

	const appTarget = new URL(appDatabaseUrl);
	if (
		appTarget.hostname.toLowerCase() === testTarget.hostname.toLowerCase() &&
		(appTarget.port || "5432") === (testTarget.port || "5432") &&
		decodeURIComponent(appTarget.pathname.slice(1)) === testDatabaseName
	) {
		throw new Error("Refusing to run Vitest against the application database");
	}
}

export default defineConfig({
	test: {
		env: {
			DATABASE_URL: testDatabaseUrl,
			DATABASE_SSL: process.env.TEST_DATABASE_SSL ?? "disable",
			TEST_DATABASE_NAME: testDatabaseName,
			TEST_DATABASE_USER: testDatabaseUser,
		},
		pool: "threads",
		maxWorkers: 1,
	},
});
