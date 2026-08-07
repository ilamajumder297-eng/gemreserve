import mysql from "mysql2/promise";

const pool = mysql.createPool({
  host: process.env.DATABASE_HOST || "127.0.0.1",
  port: Number(process.env.DATABASE_PORT || 3306),
  user: process.env.DATABASE_USER || "root",
  password: process.env.DATABASE_PASSWORD || "",
  database: process.env.DATABASE_NAME || "Gemreserve",
  waitForConnections: true,
  connectionLimit: Number(process.env.DATABASE_POOL_SIZE || 10),
  queueLimit: 0,
  timezone: "Z",
});

export async function query<T = any>(sql: string, values?: any[]) {
  const [rows] = await pool.execute(sql, values);
  return rows as T[];
}

export async function getConnection() {
  return pool.getConnection();
}

export default pool;
