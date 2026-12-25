import { expect, test, type Page } from "@playwright/test";

const openStory = async (page: Page, id: string) => {
  await page.goto(`/iframe.html?id=${id}&viewMode=story`);
  await expect(page.locator("#storybook-root > *").first()).toBeAttached();
};

const trigger = (page: Page) =>
  page.getByRole("button", { name: "Open color picker" });
const preset = (page: Page, name: string) =>
  page.getByRole("button", { name: `Select ${name} color`, exact: true });
const slider = (page: Page, name: string) =>
  page.getByRole("slider", { name });
const background = (page: Page) => page.locator("#background");

const expectSliders = async (
  page: Page,
  [hue, saturation, lightness]: [number, number, number],
) => {
  await expect(slider(page, "Hue")).toHaveValue(String(hue));
  await expect(slider(page, "Saturation")).toHaveValue(String(saturation));
  await expect(slider(page, "Lightness")).toHaveValue(String(lightness));
};

test.describe("PickerModal", () => {
  for (const story of [
    "preset-selected",
    "custom-color",
    "sliders-at-minimum",
    "sliders-at-maximum",
  ]) {
    test(story, async ({ page }) => {
      await openStory(page, `components-pickermodal--${story}`);
      await expect(page).toHaveScreenshot(`modal-${story}.png`);
    });
  }
});

test.describe("App", () => {
  test.beforeEach(async ({ page }) => {
    await openStory(page, "app--default");
  });

  test("closed", async ({ page }) => {
    await expect(trigger(page)).toHaveCSS("width", "50px");
    await expect(page).toHaveScreenshot("app-closed.png");
  });

  test("grows the trigger on hover", async ({ page }) => {
    await trigger(page).hover();
    await expect(trigger(page)).toHaveCSS("width", "55px");
    await expect(page).toHaveScreenshot("app-hovered.png");

    await page.mouse.move(0, 0);
    await expect(trigger(page)).toHaveCSS("width", "50px");
    await expect(page).toHaveScreenshot("app-closed.png");
  });

  test("opens, and closes from the trigger or an outside click", async ({
    page,
  }) => {
    await trigger(page).click();
    await expect(page).toHaveScreenshot("app-open.png");

    await page.getByText("Preset Colors").click();
    await expect(slider(page, "Hue")).toBeVisible();

    await trigger(page).click();
    await expect(slider(page, "Hue")).toHaveCount(0);

    await trigger(page).click();
    await expect(slider(page, "Hue")).toBeVisible();
    await page.mouse.click(100, 100);
    await expect(slider(page, "Hue")).toHaveCount(0);
    await expect(page).toHaveScreenshot("app-closed.png");
  });

  for (const [name, color, hsl] of [
    ["White", "rgb(255, 255, 255)", [0, 0, 100]],
    ["Black", "rgb(0, 0, 0)", [0, 0, 0]],
    ["Gray", "rgb(128, 128, 128)", [0, 0, 50]],
    ["White Smoke", "rgb(245, 245, 245)", [0, 0, 96]],
    ["Light Gray", "rgb(236, 236, 236)", [0, 0, 93]],
    ["Linen", "rgb(244, 241, 236)", [37, 27, 94]],
  ] as const) {
    test(`selects the ${name} preset`, async ({ page }) => {
      await trigger(page).click();
      await preset(page, name).click();
      await expect(background(page)).toHaveCSS("background-color", color);
      await expectSliders(page, [...hsl]);
      await expect(page).toHaveScreenshot(
        `app-preset-${name.toLowerCase().replace(" ", "-")}.png`,
      );
    });
  }

  test("changes the color with the sliders", async ({ page }) => {
    await trigger(page).click();
    await preset(page, "Gray").click();
    await slider(page, "Saturation").fill("60");
    await slider(page, "Hue").fill("210");
    await slider(page, "Lightness").fill("40");
    await expect(background(page)).toHaveCSS(
      "background-color",
      "rgb(41, 102, 163)",
    );
    await expectSliders(page, [210, 60, 40]);
    await expect(page).toHaveScreenshot("app-sliders.png");
  });

  test("keeps the sliders in step with the resulting color", async ({
    page,
  }) => {
    await trigger(page).click();
    await preset(page, "Linen").click();
    // Full lightness is plain white, which has no hue or saturation.
    await slider(page, "Lightness").fill("100");
    await expectSliders(page, [0, 0, 100]);
    // Still white, so the color does not change and the hue stays put.
    await slider(page, "Hue").fill("120");
    await expectSliders(page, [120, 0, 100]);
    await expect(page).toHaveScreenshot("app-sliders-white.png");
  });

  test("drags a slider without losing the pointer", async ({ page }) => {
    await trigger(page).click();
    await preset(page, "Linen").click();
    const box = (await slider(page, "Hue").boundingBox())!;
    const y = box.y + box.height / 2;
    await page.mouse.move(box.x + 40, y);
    await page.mouse.down();
    await page.mouse.move(box.x + box.width / 2, y, { steps: 8 });
    await page.mouse.up();
    await expect(slider(page, "Hue")).toHaveValue("180");
    await expect(page).toHaveScreenshot("app-dragged.png");
  });
});
