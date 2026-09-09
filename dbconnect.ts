import mysql from "mysql";
import dotenv from "dotenv";

dotenv.config();

const dbHost = process.env.DB_HOST || "gonggang.net";
const dbPort = process.env.DB_PORT ? parseInt(process.env.DB_PORT) : 3306;
const dbUser = process.env.DB_USER || "u910454988_actnpt44";
const dbPassword = process.env.DB_PASSWORD || "1u[M]7oG";
const dbName = process.env.DB_NAME || "u910454988_actnpt44";

console.log(`[DB] Initializing MySQL pool for ${dbUser}@${dbHost}:${dbPort}/${dbName}`);

export const conn = mysql.createPool({
  connectionLimit: 10,
  host: dbHost,
  port: dbPort,
  user: dbUser,
  password: dbPassword,
  database: dbName,
});

