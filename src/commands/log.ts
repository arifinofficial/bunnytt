import chalk from "chalk";
import db from "../db"
import type { Session } from "../types/session";
import { Command } from "commander";
import { SESSION_STATUS } from "../constants/session";

export const logCommand = new Command()
    .command("log")
    .description("Log the latest sessions")
    .option("-l, --limit <number>", "Limit the number of sessions to log", "10")
    .option("-s, --status <string>", "Filter sessions by status")
    .action((options) => {
        const limit = options.limit;
        const filters: string[] = [];

        if (options.status) {
            switch (options.status) {
                case SESSION_STATUS.ACTIVE:
                    filters.push(`status = '${SESSION_STATUS.ACTIVE}'`);
                    break;
                case SESSION_STATUS.PAUSED:
                    filters.push(`status = '${SESSION_STATUS.PAUSED}'`);
                    break;
                case SESSION_STATUS.COMPLETED:
                    filters.push(`status = '${SESSION_STATUS.COMPLETED}'`);
                    break;
                default:
                    console.log(chalk.red("Invalid status"));
                    return;
            }
        }

        const query = `SELECT * FROM sessions ${filters.length > 0 ? `WHERE ${filters.join(" AND ")}` : ""} ORDER BY id DESC LIMIT ${limit}`;
        const sessions = db.prepare(query).all() as Session[];

        if (sessions.length < 1) {
            console.log(chalk.red("No sessions found"));
            return;
        }

        for (const session of sessions) {
            const start = new Date(session.start_time);
            const end = session.end_time ? new Date(session.end_time) : null;
            const duration = end ? Math.round((end.getTime() - start.getTime()) / 60000) : 0;
            const durationText = durationFormat(duration);

            const endTime = end?.toLocaleString() ?? "";
            const statusText = session.status === SESSION_STATUS.ACTIVE ? "ongoing" : session.status === SESSION_STATUS.PAUSED ? "paused" : "";

            console.log(
                chalk.cyan(`• `) +
                chalk.bold.white(`ID ${session.id} `) +
                chalk.gray(`| `) +
                chalk.cyan(`${start.toLocaleString()} `) +
                chalk.gray("→ ") +
                `${chalk.magenta(endTime)} ${chalk.yellow(statusText)}` +
                (duration ? chalk.white(` (${durationText})`) : "")
            )
        }
    });

const durationFormat = (duration: number) => {
    if (duration > 60 && duration < 60 * 24) {
        const hours = Math.floor(duration / 60);
        const minutes = duration % 60;
        return `${hours}h ${minutes}m`;
    } else if (duration >= 60 * 24) {
        const days = Math.floor(duration / (60 * 24));
        const hours = Math.floor((duration % (60 * 24)) / 60);
        const minutes = duration % 60;
        return `${days}d ${hours}h ${minutes}m`;
    } else {
        return `${duration}m`;
    }
}
