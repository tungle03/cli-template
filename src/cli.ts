#!/usr/bin/env node
/**
 * Template CLI — không cần thư viện ngoài, dùng parseArgs có sẵn của Node.
 * Chạy dev:  pnpm dev greet --name Tung --loud
 * Build:     pnpm build && node dist/cli.js greet --name Tung
 */
import { parseArgs } from "node:util";

const HELP = `mytool — CLI template

Usage:
  mytool <command> [options]

Commands:
  greet            Chào một người
  version          In phiên bản

Options cho "greet":
  --name <string>  Tên người cần chào   (mặc định: "world")
  --loud           IN HOA cho to
  -h, --help       Hiện trợ giúp
`;

function cmdGreet(argv: string[]): number {
  const { values } = parseArgs({
    args: argv,
    options: {
      name: { type: "string", default: "world" },
      loud: { type: "boolean", default: false },
      help: { type: "boolean", short: "h", default: false },
    },
  });

  if (values.help) {
    console.log(HELP);
    return 0;
  }

  let msg = `Xin chào, ${values.name}!`;
  if (values.loud) msg = msg.toUpperCase();
  console.log(msg);
  return 0;
}

function main(): number {
  const [command, ...rest] = process.argv.slice(2);

  switch (command) {
    case "greet":
      return cmdGreet(rest);
    case "version":
      console.log("0.1.0");
      return 0;
    case undefined:
    case "-h":
    case "--help":
    case "help":
      console.log(HELP);
      return command ? 0 : 1;
    default:
      console.error(`Lỗi: lệnh không tồn tại "${command}"\n`);
      console.error(HELP);
      return 1;
  }
}

process.exit(main());
