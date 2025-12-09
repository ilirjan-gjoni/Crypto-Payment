import "@std/dotenv/load";
import { neon } from "@neondatabase/serverless";
import { drizzle } from "drizzle-orm/neon-http";
import * as schema from "./schema.ts";

const databaseUrl = Deno.env.get("DATABASE_URL")!; // move url to env, safer

const sql = neon(databaseUrl);
export const db = drizzle(sql, { schema });
