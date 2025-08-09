import { Command } from "commander";
import db from "../db";
import type { Session } from "../types/session";
import chalk from "chalk";
import { SESSION_STATUS } from "../constants/session";

export const pauseCommand = new Command()
    .command("pause")
    .description("Pause the current session")
    .action(() => {
        const data = db.prepare(
            `SELECT * FROM sessions WHERE status = '${SESSION_STATUS.ACTIVE}' ORDER BY id DESC LIMIT 1`
        ).get() as Session | undefined;

        if (!data) {
            console.log(chalk.red("No active session to pause"));
            return;
        }

        const endTime = new Date().toISOString();
        const stmt = db.prepare(
            `UPDATE sessions SET end_time = ?, updated_at = ?, status = ? WHERE id = ?`
        );
        stmt.run(
            endTime,
            endTime,
            SESSION_STATUS.PAUSED,
            data.id
        );
        console.log(chalk.green("✅ Paused tracking at"), chalk.bold(new Date().toLocaleString()));
    });
    