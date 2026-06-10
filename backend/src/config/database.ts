import { Pool } from 'pg';


const connectionString = process.env.DATABASE_URL

const pool = new Pool(
  connectionString 
    ? { connectionString, ssl: { rejectUnauthorized: false } } 
    : {
        host: process.env.DB_HOST,
        port: parseInt(process.env.DB_PORT || '5432'),
        database: process.env.DB_NAME,
        user: process.env.DB_USER,
        password: process.env.DB_PASSWORD,
      }
);

export const db = {
  query: (text: string, params?: any[]) => pool.query(text, params),
  connect: () => pool.connect(),
  pool
};
