import { test, expect } from "@playwright/test";

test.describe("Basic Smoke Tests", () => {
  test("homepage loads successfully", async ({ page }) => {
    await page.goto("/");
    await expect(page).toHaveTitle(/Ganesh Motors/);
    await expect(page.locator("h1")).toContainText("Find Your Dream Car");
  });

  test("inventory page loads and shows cars", async ({ page }) => {
    await page.goto("/inventory");
    await expect(page.locator("h1")).toContainText("Vehicle Inventory");
  });

  test("can navigate to about page", async ({ page }) => {
    await page.goto("/");
    await page.click("text=About");
    await expect(page).toHaveURL(/.*about/);
    await expect(page.locator("h1")).toContainText("About");
  });

  test("can navigate to contact page", async ({ page }) => {
    await page.goto("/");
    await page.click("text=Contact");
    await expect(page).toHaveURL(/.*contact/);
    await expect(page.locator("h1")).toContainText("Contact");
  });

  test("admin login page loads", async ({ page }) => {
    await page.goto("/login");
    await expect(page.locator("h2")).toContainText("Admin Login");
    await expect(page.locator('input[type="email"]')).toBeVisible();
    await expect(page.locator('input[type="password"]')).toBeVisible();
  });
});
