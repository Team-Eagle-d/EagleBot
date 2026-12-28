import { defineConfig, getKnexTimestampPrefix } from "kysely-ctl";
import { createClient } from "@eaglebot/database";
import type { EagleBotDatabase } from "./src/database";

export default defineConfig({
    kysely: createClient<EagleBotDatabase>(process.env["DATABASE_URL"]!),
    migrations: {
        getMigrationPrefix: getKnexTimestampPrefix
    }
});
