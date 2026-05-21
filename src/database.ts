import DatabaseLib from "better-sqlite3";

class Database {
  private static instance: Database | null = null;
  private db: DatabaseLib.Database;

  private constructor() {
    this.db = new DatabaseLib("agenda.db");
    this.db.exec(
      "CREATE TABLE IF NOT EXISTS citas (" +
        "id INTEGER PRIMARY KEY AUTOINCREMENT," +
        "titulo TEXT NOT NULL," +
        "fecha TEXT NOT NULL," +
        "hora TEXT NOT NULL," +
        "descripcion TEXT" +
      ");"
    );
  }

  public static getInstance(): Database {
    if (!Database.instance) {
      Database.instance = new Database();
    }

    return Database.instance;
  }

  public getConnection(): DatabaseLib.Database {
    return this.db;
  }
}

export default Database.getInstance();
