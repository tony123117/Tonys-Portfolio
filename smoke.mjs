import puppeteer from "puppeteer-core";

const BASE = "http://localhost:3200";
for (let i = 0; i < 30; i++) {
  try {
    const r = await fetch(BASE);
    if (r.ok) break;
  } catch {}
  await new Promise((r) => setTimeout(r, 1000));
}

const browser = await puppeteer.launch({
  executablePath: "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
  headless: "new",
  args: ["--no-sandbox"],
});
const errors = [];
const failed = [];
const page = await browser.newPage();
page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
page.on("pageerror", (e) => errors.push("PAGEERROR: " + e.message));
page.on("requestfailed", (r) => failed.push(r.url()));
await page.setViewport({ width: 1440, height: 1000 });
const res = await page.goto(BASE, { waitUntil: "networkidle2", timeout: 120000 });
await new Promise((r) => setTimeout(r, 3000));

const desktop = await page.evaluate(() => {
  const text = document.body.innerText;
  const links = [...document.querySelectorAll("a[href]")].map((a) => a.href);
  return {
    width: innerWidth,
    scrollWidth: document.documentElement.scrollWidth,
    portrait: [...document.querySelectorAll("img")].map((i) => i.naturalWidth),
    checks: {
      inkverse: text.includes("InkVerse"),
      vtu: text.includes("Mini VTU Wallet"),
      telecom: text.includes("Telecom RCA Automation System"),
      fiesta: text.includes("Fiesta Agency"),
      schools: text.includes("Vintage Grace International School"),
      experiments: text.includes("Experiments & Concepts"),
      akaraiwe: text.includes("Akaraiwe Associates"),
      amadeo: text.includes("Amadeo Event Center"),
      oldFarm: text.includes("Farm Website"),
      oldRestaurant: text.includes("Restaurant Website"),
      resume: text.toLowerCase().includes("résumé"),
    },
    unsafeBlank: [...document.querySelectorAll('a[target="_blank"]')].filter(
      (a) => !/noopener|noreferrer/.test(a.rel)
    ).length,
    links: links.length,
  };
});

const mobile = await browser.newPage();
await mobile.setViewport({ width: 390, height: 844, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
await mobile.goto(BASE, { waitUntil: "networkidle2", timeout: 120000 });
await new Promise((r) => setTimeout(r, 2500));
const mobileData = await mobile.evaluate(() => ({
  scrollWidth: document.documentElement.scrollWidth,
  innerWidth: innerWidth,
}));

console.log(JSON.stringify({ status: res?.status(), desktop, mobile: mobileData, errors, failed }, null, 2));
await browser.close();
