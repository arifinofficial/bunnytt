#!/usr/bin/env bun

import { Command } from "commander";
import { startCommand } from "./commands/start";
import { stopCommand } from "./commands/stop";
import { logCommand } from "./commands/log";
import { pauseCommand } from "./commands/pause";

const pkg = await Bun.file("package.json").json();

const program = new Command();

program
    .name(pkg.name)
    .version(pkg.version)
    .description(pkg.description);

program
    .addCommand(startCommand);

program
    .addCommand(pauseCommand);

program
    .addCommand(stopCommand);

program
    .addCommand(logCommand);

program.parse();