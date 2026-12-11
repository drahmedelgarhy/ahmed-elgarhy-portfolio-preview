import { execSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

const basePath = (process.env.NEXT_PUBLIC_BASE_PATH || "/ahmed-elgarhy-portfolio-preview").replace(/\/+$/, "");
const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL || `https://drahmedelgarhy.github.io${basePath}`;

execSync("npx next build", {
  stdio: "inherit",
  env: {
    ...process.env,
    NEXT_BUILD_TARGET: "gh-pages",
    NEXT_PUBLIC_BASE_PATH: basePath,
    NEXT_PUBLIC_SITE_URL: siteUrl,
  },
});

const outDir = path.resolve(process.cwd(), "out");
fs.writeFileSync(path.join(outDir, ".nojekyll"), "");
