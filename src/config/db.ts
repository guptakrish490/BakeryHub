import { Pool } from "pg";
import { DATABASE_URL } from "./env.js";

export const pool = new Pool({
    connectionString: DATABASE_URL,
    max: 24,
    idleTimeoutMillis: 30000,
    connectionTimeoutMillis: 20000,
    ssl: {
        rejectUnauthorized: false
    }
});

pool.on("error", (err) => {
    console.error("Unexpected database error:", err);
});