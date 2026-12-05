import { PORT } from './config/env.js';

import app from './app.js';
import { pool } from './config/db.js';
import redis from './config/redis.js';

const shutdown = async () => {
    await app.close();
    if (redis.isOpen) await redis.quit();
    await pool.end();
    process.exit(0);
};

process.on("SIGINT", shutdown);
process.on("SIGTERM", shutdown);

const start = async () => {
    try {
        await pool.query("SELECT 1");
        console.log("PostgreSQL connected.");

        await redis.connect();

        await app.listen({
            port: PORT,
            host: "127.0.0.1"
        });
    } catch (err) {
        app.log.error(err);
        await pool.end();

        process.exit(1);
    }
}

start();