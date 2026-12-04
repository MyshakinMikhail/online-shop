import { afterAll, beforeAll } from "vitest";
import { disconnectDB } from "../../src/db";
import { resetTestDatabase } from "./testDatabase";

beforeAll(resetTestDatabase);
afterAll(disconnectDB);
