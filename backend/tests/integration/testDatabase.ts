import { QueryTypes } from "sequelize";
import { clearAndCreateDB, clearTables, sequelize } from "../../src/db";

const assertTestDatabase = async () => {
	const [identity] = await sequelize.query<{
		database_name: string;
		role_name: string;
		is_superuser: boolean;
	}>(
		`SELECT current_database() AS database_name,
		        rolname AS role_name,
		        rolsuper AS is_superuser
		 FROM pg_catalog.pg_roles
		 WHERE rolname = current_user`,
		{ type: QueryTypes.SELECT }
	);

	if (
		!identity ||
		identity.database_name !== process.env.TEST_DATABASE_NAME ||
		identity.role_name !== process.env.TEST_DATABASE_USER ||
		identity.is_superuser !== false
	) {
		throw new Error("Refusing to clear tables outside the configured test database and role");
	}
};

export const resetTestDatabase = async () => {
	await assertTestDatabase();
	await clearAndCreateDB();
};

export const clearTestTables = async () => {
	await assertTestDatabase();
	await clearTables();
};
