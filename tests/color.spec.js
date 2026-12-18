const { test, expect } = require("@playwright/test");
const path = require("path");
const { pathToFileURL } = require("url");

const pageUrl = pathToFileURL(path.join(__dirname, "..", "color.html")).href;

const colors = [
  { name: "голубой", background: "rgb(232, 238, 246)", ink: "rgb(26, 35, 50)" },
  { name: "персиковый", background: "rgb(246, 228, 216)", ink: "rgb(58, 36, 24)" },
  { name: "мятный", background: "rgb(216, 240, 230)", ink: "rgb(22, 48, 40)" },
  { name: "сиреневый", background: "rgb(234, 223, 246)", ink: "rgb(42, 29, 58)" },
  { name: "песочный", background: "rgb(244, 239, 216)", ink: "rgb(51, 44, 20)" },
];

test("кнопка по кругу меняет цвет экрана и подпись", async ({ page }) => {
  await page.goto(pageUrl);

  await expect(page).toHaveTitle("Смена цвета");
  await expect(page.getByRole("heading", { name: "Цвет экрана" })).toBeVisible();

  const button = page.getByRole("button", { name: "Сменить цвет" });
  const label = page.locator("#label");

  for (const color of colors) {
    await expect(label).toHaveText(`Сейчас: ${color.name}`);
    await expect(page.locator("body")).toHaveCSS("background-color", color.background);
    await expect(page.locator("body")).toHaveCSS("color", color.ink);
    await button.click();
  }

  await expect(label).toHaveText("Сейчас: голубой");
  await expect(page.locator("body")).toHaveCSS("background-color", colors[0].background);
});
