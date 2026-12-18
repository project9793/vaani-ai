const { spawn } = require("child_process");
const http = require("http");
const puppeteer = require("puppeteer-core");

const PORT = 3111;
const BASE = `http://127.0.0.1:${PORT}`;

const SHOTS = [
  { path: "/pricing", name: "pricing-payments-off", w: 1440, h: 1000 },
  { path: "/app/billing", name: "billing-payments-off", w: 1440, h: 1000 },
  { path: "/app/billing", name: "billing-mobile", w: 390, h: 844, mobile: true },
];

function waitFor(url, tries = 60) {
  return new Promise((resolve, reject) => {
    let n = 0;
    const tick = () => {
      http
        .get(url, (res) => {
          res.resume();
          resolve();
        })
        .on("error", () => {
          if (++n > tries) return reject(new Error("server did not start"));
          setTimeout(tick, 500);
        });
    };
    tick();
  });
}

(async () => {
  const server = spawn("npx", ["next", "start", "-p", String(PORT)], {
    cwd: "/scratch/work/vaani-push",
    env: { ...process.env, NODE_ENV: "production" },
    stdio: "ignore",
  });

  const errors = [];
  try {
    await waitFor(BASE);
    const browser = await puppeteer.launch({
      executablePath: "/usr/local/bin/chromium",
      args: ["--no-sandbox", "--disable-dev-shm-usage", "--force-color-profile=srgb"],
      headless: "new",
    });

    for (const s of SHOTS) {
      const page = await browser.newPage();
      const msgs = [];
      page.on("console", (m) => {
        if (m.type() === "error") msgs.push(m.text());
      });
      page.on("pageerror", (e) => msgs.push("pageerror: " + e.message));
      await page.setViewport({
        width: s.w,
        height: s.h,
        deviceScaleFactor: 1,
        isMobile: !!s.mobile,
        hasTouch: !!s.mobile,
      });
      await page.goto(BASE + s.path, { waitUntil: "networkidle0", timeout: 45000 });
      await new Promise((r) => setTimeout(r, 700));
      await page.screenshot({ path: `/scratch/work/shots2/${s.name}.png`, fullPage: false });
      if (msgs.length) errors.push(`${s.name}: ${msgs.slice(0, 3).join(" | ")}`);
      await page.close();
    }

    await browser.close();
    console.log("SHOTS_OK");
    console.log("CONSOLE_ERRORS:", errors.length ? JSON.stringify(errors, null, 1) : "none");
  } catch (e) {
    console.log("FAILED:", e.message);
  } finally {
    server.kill("SIGTERM");
    setTimeout(() => process.exit(0), 500);
  }
})();
