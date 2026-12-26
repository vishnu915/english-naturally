import { chromium } from "playwright";
import assert from "node:assert/strict";
const browser = await chromium.launch({
  executablePath: process.env.CHROME || "/usr/bin/chromium",
  args: [
    "--no-sandbox",
    "--use-fake-device-for-media-stream",
    "--use-fake-ui-for-media-stream",
  ],
});
try {
  const page = await browser.newPage({
    viewport: { width: 1400, height: 960 },
  });
  let errors = [];
  page.on("pageerror", (e) => {
    errors.push(e);
    console.log(e);
  });
  await page.goto("http://localhost:5173");
  await page.waitForSelector(".hero");
  await page.waitForTimeout(600);
  await page.screenshot({ path: "/tmp/home.png" });
  await page.getByText("Start lesson").click();
  await page.getByRole("button", { name: "are", exact: true }).click();
  await page.getByText("Mark complete").click();
  await page.reload();
  await page.waitForSelector("textarea");
  assert(
    await page.evaluate(() => JSON.parse(localStorage.english).done["1-0"]),
  );
  for (let x of [
    2,
    3,
    4,
    5,
    6,
    7,
    8,
    9,
    10,
    11,
    12,
    13,
    14,
    15,
    16,
    17,
    "1/90",
    "1/90/6",
  ]) {
    await page.goto("http://localhost:5173/#/" + x);
    await page.waitForTimeout(220);
    assert(await page.locator("article").count(), x);
    if (x === 17) {
      const wait=page.waitForEvent("download")
      await page.getByText("Export backup").click()
      const path=await (await wait).path()
      await page.evaluate(()=>localStorage.clear())
      page.once("dialog",dialog=>dialog.accept())
      await page.locator('input[type="file"]').setInputFiles(path)
      await page.waitForFunction(()=>JSON.parse(localStorage.english||'{}').records?.length===1)
      await page.waitForLoadState()
    }
    if (x === 7) {
      await page.getByText("Record 00:00").click();
      await page.waitForTimeout(1400);
      await page.locator("button.primary").first().click();
      await page.waitForSelector("audio");
    }
  }
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("http://localhost:5173/#/0");
  await page.waitForSelector(".hero");
  assert(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= innerWidth,
    ),
  );
  assert.deepEqual(errors, []);
  console.log("Browser smoke passed");
} finally {
  await browser.close();
}
