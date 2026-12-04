import pg from "pg";
import dotenv from "dotenv";

dotenv.config();


console.log(
    "DATABASE_URL disponible :",
    Boolean(process.env.DATABASE_URL)
);

const { Pool } = pg;

const pool = process.env.DATABASE_URL
  ? new Pool({
      connectionString: process.env.DATABASE_URL,
      ssl: {
        rejectUnauthorized: false
      }
    })
  : new Pool({
      host: process.env.DB_HOST,
      port: process.env.DB_PORT,
      user: process.env.DB_USER,
      password: process.env.DB_PASSWORD,
      database: process.env.DB_NAME
    });

export default pool;
