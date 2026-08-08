import { spawnSync } from "node:child_process";

const nextCommand = process.platform === "win32" ? "next.cmd" : "next";
const result = spawnSync(nextCommand, ["build"], {
  stdio: "inherit",
  env: {
    ...process.env,
    RENDER_STATIC_EXPORT: "1",
  },
});

if (result.error) {
  console.error(result.error.message);
  process.exit(1);
}

process.exit(result.status ?? 1);
