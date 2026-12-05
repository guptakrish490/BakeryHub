import dotenv from "dotenv";

dotenv.config();

export const DATABASE_URL = String(process.env.DATABASE_URL);
export const REDIS_URL = String(process.env.REDIS_URL);
export const PORT = Number(process.env.PORT) || 3000;