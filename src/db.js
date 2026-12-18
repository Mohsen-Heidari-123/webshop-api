// Läser värdena från .env så att lösenordet inte ligger i koden.
import "dotenv/config";
import mysql from "mysql2/promise";

// En pool = flera färdiga anslutningar till databasen som återanvänds.
export const pool = mysql.createPool({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME
});