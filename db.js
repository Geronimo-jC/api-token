import DataBase from "better-sqlite3";
const db = new DataBase("dataBase.db");

db.exec(`
    CREATE TABLE IF NOT EXISTS usuarios(
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        username TEXT UNIQUE,
        password TEXT
    );
`)


export default db;