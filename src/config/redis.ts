import { createClient } from 'redis';
import { REDIS_URL } from './env.js';

const redis = createClient({
    url: REDIS_URL,

    socket: {
        connectTimeout: 5000,

        reconnectStrategy: (retries, cause) => {
            console.error(`Redis reconnect attempt: ${retries}`,
                cause.message
            );

            if (retries > 10) {
                return new Error("Redis reconnection limit reached");
            }

            return Math.min(retries * 100, 3000);
        },
    }
})

redis.on("error", (error) => {
    console.error("Redis Client Error:", error);
});

redis.on("connect", () => {
    console.log("Connecting to Redis...");
});

redis.on("ready", () => {
    console.log("Redis is ready");
});

redis.on("reconnecting", () => {
    console.log("Reconnecting to Redis...");
});

export default redis;