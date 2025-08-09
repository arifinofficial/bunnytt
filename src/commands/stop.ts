import chalk from "chalk";
import db from "../db";
import type { Session } from "../types/session";
import { Command } from "commander";
import { SESSION_STATUS } from "../constants/session";

export const stopCommand = new Command()
    .command("stop")
    .description("Stop the latest active session")
    .action(() => {
        const data = db.prepare(
            "SELECT * FROM sessions WHERE end_time IS NULL ORDER BY id DESC LIMIT 1"
        ).get() as Session | undefined;

        if (!data) {
            console.log(chalk.red("No active session to stop"));
            return;
        }

        const endTime = new Date().toISOString();
        const stmt = db.prepare(
            `UPDATE sessions SET end_time = ?, updated_at = ?, status = ? WHERE id = ?`
        );
        stmt.run(
            endTime,
            endTime,
            SESSION_STATUS.COMPLETED,
            data.id
        );
        console.log(chalk.green("✅ Stopped tracking at"), chalk.bold(new Date().toLocaleString()));
    });
