import chalk from "chalk";
import db from "../db"
import { SESSION_STATUS } from "../constants/session";
import type { Session } from "../types/session";
import { Command } from "commander";

export const startCommand = new Command()
    .command("start")
    .description("Start a new session")
    .action(() => {
        const check = db.prepare(
            `SELECT * FROM sessions WHERE status = '${SESSION_STATUS.ACTIVE}' ORDER BY id DESC LIMIT 1`
        ).get() as Session | undefined;

        if (check) {
            console.log(chalk.red("An active session is already running, stop or pause it first"));
            return;
        }

        const stmt = db.prepare(
            `INSERT INTO sessions (status, start_time, created_at, updated_at) VALUES (?, ?, ?, ?)`
        );
        stmt.run(
            SESSION_STATUS.ACTIVE,
            new Date().toISOString(),
            new Date().toISOString(),
            new Date().toISOString()
        );
        console.log(chalk.green("⏳ Started tracking at"), chalk.bold(new Date().toLocaleString()));
    });