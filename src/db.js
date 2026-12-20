// Läser .env så att process.env.DB_HOST och de andra finns.
import "dotenv/config";
import mysql from "mysql2/promise";

// En pool = en uppsättning färdiga kopplingar till databasen som återanvänds.
export const pool = mysql.createPool({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  // NYTT: tillåt att MySQL skickar sin nyckel vid inloggning.
  // Det är säkert på localhost. När databasen ligger i molnet använder man ssl i stället.
  allowPublicKeyRetrieval: true
});