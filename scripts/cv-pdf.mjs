// Prints the /cv page to public/resume.pdf with a local Chrome or Edge (headless).
// Usage: start the site (`pnpm dev`), then run `pnpm cv:pdf`. Optional: CV_URL=http://localhost:3000/cv
import { execFileSync } from "node:child_process"
import { existsSync } from "node:fs"
import path from "node:path"

const url = process.env.CV_URL ?? "http://localhost:3000/cv"
const out = path.resolve("public", "resume.pdf")

const candidates = [
  process.env.CHROME_PATH,
  "C:/Program Files/Google/Chrome/Application/chrome.exe",
  "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  "/usr/bin/google-chrome",
  "/usr/bin/chromium",
].filter(Boolean)

const browser = candidates.find((p) => existsSync(p))
if (!browser) {
  console.error("No Chrome/Edge found. Set CHROME_PATH to your browser executable.")
  process.exit(1)
}

execFileSync(
  browser,
  ["--headless=new", "--disable-gpu", "--no-pdf-header-footer", "--virtual-time-budget=5000", `--print-to-pdf=${out}`, url],
  { stdio: "inherit" },
)
console.log(`Wrote ${out}`)
