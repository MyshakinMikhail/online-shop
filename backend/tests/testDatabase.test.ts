import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { clearTestTables, resetTestDatabase } from "./integration/testDatabase";

const db = vi.hoisted(() => ({
	query: vi.fn(),
	clearAndCreateDB: vi.fn(),
	clearTables: vi.fn(),
}));

vi.mock("../src/db", () => ({
	sequelize: { query: db.query },
	clearAndCreateDB: db.clearAndCreateDB,
	clearTables: db.clearTables,
}));

const testIdentity = {
	database_name: "testing",
	role_name: "shop_test_runner",
	is_superuser: false,
};

beforeEach(() => {
	vi.resetAllMocks();
	vi.stubEnv("TEST_DATABASE_NAME", testIdentity.database_name);
	vi.stubEnv("TEST_DATABASE_USER", testIdentity.role_name);
});

afterEach(() => {
	vi.unstubAllEnvs();
});

describe.each([
	{ name: "schema reset", run: resetTestDatabase, clear: db.clearAndCreateDB },
	{ name: "table cleanup", run: clearTestTables, clear: db.clearTables },
])("$name", ({ run, clear }) => {
	it("clears the verified test database", async () => {
		db.query.mockResolvedValue([testIdentity]);

		await run();

		expect(clear).toHaveBeenCalledOnce();
	});

	it.each([
		{ ...testIdentity, database_name: "another_database" },
		{ ...testIdentity, role_name: "another_role" },
		{ ...testIdentity, is_superuser: true },
	])("rejects an unsafe database identity %j", async identity => {
		db.query.mockResolvedValue([identity]);

		await expect(run()).rejects.toThrow("Refusing to clear tables");
		expect(clear).not.toHaveBeenCalled();
	});
});
