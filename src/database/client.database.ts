import { createClient } from "@eaglebot/database";
import type { EagleBotDatabase } from "./database.type";

export const client = createClient<EagleBotDatabase>(process.env["DATABASE_URL"]!);
export type EagleBotDBClient = typeof client;