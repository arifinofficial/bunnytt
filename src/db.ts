import { Database } from "bun:sqlite";
import { join } from "path";
import { existsSync, mkdirSync } from "fs";

const dbDir = join(import.meta.dir, "..", "data");
if (!existsSync(dbDir))
    mkdirSync(dbDir);

const db = new Database(join(dbDir, "bunnytt.db"));

db.run(`
    CREATE TABLE IF NOT EXISTS sessions (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        status TEXT NOT NULL,
        start_time TEXT NOT NULL,
        end_time TEXT,
        created_at TEXT NOT NULL,
        updated_at TEXT NOT NULL
    )
`);

export default db;
