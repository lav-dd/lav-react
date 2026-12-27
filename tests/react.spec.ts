import { readdirSync } from "node:fs";
import { expect, test } from "@playwright/test";

// サーバーで描いたHTMLとブラウザで描いた中身が違うと、Reactは描き直してコンソールにエラーを出す
const pages = readdirSync("src/routes").map((file) => file.replace(".tsx", ""));

for (const name of pages) {
  test(`${name}: 開いたときにエラーが出ない`, async ({ page }) => {
    const errors: string[] = [];
    page.on("pageerror", (error) => errors.push(error.message));
    page.on("console", (message) => {
      if (message.type() === "error") errors.push(message.text());
    });
    await page.goto(name === "home" ? "/" : `/${name}`, { waitUntil: "networkidle" });
    await expect(page.locator("main")).toHaveCount(1);
    expect(errors).toEqual([]);
  });
}

test("アコーディオン: openを変えなければ開かない", async ({ page }) => {
  await page.goto("/accordion", { waitUntil: "networkidle" });
  const details = page.locator("details", { hasText: "閉じたままにする" });
  await details.locator("summary").click();
  await expect(details).not.toHaveAttribute("open");
  await details.locator("summary").click();
  await expect(details).not.toHaveAttribute("open");
});

test("スクロールの影: 中身を足しても、右の影は最後にある", async ({ page }) => {
  await page.goto("/scroll-shadow", { waitUntil: "networkidle" });
  await page.getByRole("button", { name: "1か月足す" }).click();
  const shadow = page.locator("dads-scroll-shadow").first();
  await expect(shadow).toContainText("13月");
  expect(await shadow.evaluate((el) => el.lastElementChild?.textContent)).toBe("");
});

test("テキストエリア: フォームのリセットで文字数も戻る", async ({ page }) => {
  await page.goto("/textarea", { waitUntil: "networkidle" });
  const field = page.getByLabel("感想", { exact: true });
  const form = page.locator("form");
  const initial = await form.innerText();
  await field.fill("とてもよい");
  await expect.poll(() => form.innerText()).not.toBe(initial);
  await page.getByRole("button", { name: "感想を戻す" }).click();
  await expect(field).toHaveValue("よい");
  await expect.poll(() => form.innerText()).toBe(initial);
});

test("カルーセル: defaultIndexの絵から始まる", async ({ page }) => {
  await page.goto("/carousel", { waitUntil: "networkidle" });
  const carousel = page.locator("dads-carousel").last();
  await expect(carousel.locator("[data-js-current-number]")).toHaveText("2");
  await carousel.scrollIntoViewIfNeeded();
  await expect(carousel.getByRole("img", { name: "青い花" }).first()).toBeInViewport();
});
