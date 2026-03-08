import { env } from "../config";
import { Pool } from "pg";

export const pool = new Pool({
  user: env.DB_USER,
  host: env.DB_HOST,
  password: env.DB_PASSWORD,
  port: env.DB_PORT,
  database: env.DB_NAME,
});
