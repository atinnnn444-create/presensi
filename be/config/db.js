// config/db.js
import mysql from "mysql2/promise";

const db = mysql.createPool({
  host: "localhost",
  user: "root",
  password: "",
  database: "sipensa_db",
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
});

console.log("Database pool ready");

export default db;
