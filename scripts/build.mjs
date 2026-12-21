import { execSync } from "node:child_process";

const isCloudflare = Boolean(process.env.WORKERS_CI || process.env.CF_PAGES);

const nextEnv = isCloudflare
  ? { ...process.env, NEXT_PRIVATE_STANDALONE: "true" }
  : process.env;

execSync("npx next build", { stdio: "inherit", env: nextEnv });

if (isCloudflare) {
  console.log("\nCloudflare CI detected — compiling OpenNext bundle...\n");
  execSync("npx opennextjs-cloudflare build --skipNextBuild", {
    stdio: "inherit",
    env: process.env,
  });
}
