import dotenv from "dotenv";
import { Sequelize } from "sequelize";

dotenv.config();

const databaseUrl = process.env.DATABASE_URL?.trim();
if (!databaseUrl) {
	throw new Error("DATABASE_URL is required");
}

const sslMode = process.env.DATABASE_SSL ?? "require";
if (sslMode !== "require" && sslMode !== "disable") {
	throw new Error("DATABASE_SSL must be require or disable");
}

const sequelize = new Sequelize(databaseUrl, {
	dialect: "postgres",
	logging: false,
	dialectOptions: {
		ssl: sslMode === "require" ? { require: true, rejectUnauthorized: false } : false,
	},
});

export default sequelize;
