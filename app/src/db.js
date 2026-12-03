const { Pool } = require("pg");
const filePass = require("node:fs");

let password = process.env.POSTGRES_PASSWORD;
const passwordFilePath = process.env.POSTGRES_PASSWORD_FILE;

if (passwordFilePath) {
  password = filePass.readFileSync(passwordFilePath, "utf8").trimEnd();
}

const pool = new Pool({
  host: process.env.POSTGRES_HOST || "db",
  port: 5432,
  user: process.env.POSTGRES_USER,
  password: password,
  database: process.env.POSTGRES_DB,
});

async function initDB() {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS products (
      id SERIAL PRIMARY KEY,
      name VARCHAR(100) NOT NULL,
      price DECIMAL(10,2) NOT NULL
    )
  `);
}

module.exports = { pool, initDB };
