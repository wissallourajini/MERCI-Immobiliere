// Browser QA (playbook §12): real Chromium, desktop + mobile. Usage: npm run qa [-- http://localhost:3011]
import { chromium } from "playwright";
const BASE = process.argv[2] || "http://localhost:3011";
const pages = ["/", "/biens/", "/biens/?usage=vente", "/biens/?usage=location", "/biens/etage-de-villa-s3-meuble/", "/agence/", "/proprietaires/", "/contact/", "/mentions-legales/", "/nope/"];
let pass = 0, fail = 0;
const ok = (c, m) => { c ? pass++ : (fail++, console.log("FAIL", m)); };
const browser = await chromium.launch();
for (const [name, vp] of [["desktop", { width: 1440, height: 900 }], ["mobile", { width: 390, height: 844 }]]) {
  const ctx = await browser.newContext({ viewport: vp, hasTouch: name === "mobile" });
  const page = await ctx.newPage();
  const errors = [];
  page.on("console", (m) => m.type() === "error" && !/tile.openstreetmap|ERR_|net::|status of 404/.test(m.text()) && errors.push(m.text()));
  page.on("pageerror", (e) => errors.push(String(e)));
  await page.addInitScript(() => sessionStorage.setItem("mc:intro", "1"));
  for (const p of pages) {
    const r = await page.goto(BASE + p, { waitUntil: "networkidle" });
    ok(p === "/nope/" ? r.status() === 404 : r.status() === 200, `${name} ${p} status ${r.status()}`);
    await page.waitForTimeout(400);
    const over = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
    ok(over <= 1, `${name} ${p} horizontal overflow ${over}px`);
    ok(await page.locator("a[href='https://orioncrm.fr']").count() === 1, `${name} ${p} ORION signature`);
    ok(p === "/nope/" || await page.locator("meta[name=robots][content*=noindex]").count() === 1, `${name} ${p} noindex`);
  }
  await page.goto(BASE + "/", { waitUntil: "networkidle" });
  const hero = await page.evaluate(() => { const r = document.querySelector(".mc-hero").getBoundingClientRect(); return [r.width, r.height, innerWidth, innerHeight]; });
  ok(hero[0] === hero[2] && Math.abs(hero[1] - hero[3]) <= 1, `${name} hero fills screen ${hero}`);
  ok(await page.locator(".mc-hero video").count() === 1, `${name} hero video`);
  // listing filters live in the URL
  await page.goto(BASE + "/biens/", { waitUntil: "networkidle" });
  await page.getByRole("radio", { name: "Acheter" }).click();
  await page.waitForTimeout(300);
  ok(page.url().includes("usage=vente"), `${name} filter writes URL`);
  await page.getByRole("radio", { name: "Louer" }).click();
  await page.waitForTimeout(300);
  ok(await page.locator(".mc-grid .mc-card").count() === 1, `${name} grid is the default view`);
  await page.getByRole("radio", { name: "Liste" }).click();
  await page.waitForTimeout(300);
  ok(page.url().includes("view=list") && await page.locator(".mc-row").count() === 1, `${name} list view via URL`);
  // gallery
  await page.goto(BASE + "/biens/etage-de-villa-s3-meuble/", { waitUntil: "networkidle" });
  await page.locator(".mc-detail-main").click();
  ok(await page.locator(".mc-gal").count() === 1, `${name} gallery opens`);
  await page.keyboard.press("ArrowRight");
  ok((await page.locator(".mc-gal").innerText()).includes("2 / 5"), `${name} gallery next`);
  const mw = await page.evaluate(() => document.querySelector(".mc-detail-main")?.getBoundingClientRect().width ?? 0);
  ok(mw > 0 && mw <= 700, `${name} detail photo not oversized (${Math.round(mw)}px)`);
  await page.keyboard.press("Escape");
  ok(await page.locator(".mc-gal").count() === 0, `${name} gallery closes`);
  // map
  ok(await page.locator(".leaflet-container").count() === 1, `${name} map`);
  // navigation: visible links on desktop, Menu + drawer on small screens
  if (name === "desktop") {
    ok(await page.locator(".mc-nav-links a:visible").count() === 6, `${name} six nav links visible without clicking`);
    ok(await page.getByRole("button", { name: "Menu" }).isHidden(), `${name} no Menu button on desktop`);
  } else {
    ok(await page.locator(".mc-nav-links a:visible").count() === 0, `${name} inline links hidden`);
    await page.getByRole("button", { name: "Menu" }).click(); await page.waitForTimeout(900);
    ok(await page.locator("#drawer[data-open='1']").count() === 1, `${name} drawer opens`);
    await page.keyboard.press("Escape");
  }
  await page.screenshot({ path: `qa-screens/${name}-detail.png` }).catch(() => {});
  ok(errors.length === 0, `${name} console errors: ${errors.slice(0, 3).join(" | ")}`);
  await ctx.close();
}
await browser.close();
console.log(`qa: ${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
