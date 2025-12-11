import dotenv from "dotenv";
dotenv.config();

import mysql from "mysql2";

const db = mysql.createPool({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  DB_PORT: process.env.DB_PORT,
});

db.getConnection((err, connection) => {
  if (err) {
    console.log("MySQL connection failed.", err);
  } else {
    console.log("MySQL is connected.", process.env.DB_NAME);
    connection.release();
  }
});

export default db;
