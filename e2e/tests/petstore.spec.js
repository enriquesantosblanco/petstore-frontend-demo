import { test, expect } from '@playwright/test';
import path from 'path';

const SCREENSHOT_DIR = path.join(process.cwd(), '..', 'screenshots');

test.describe('Pets Page', () => {
  test('shows the pets list with available status by default', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('h1')).toHaveText('Find Pets');

    // Wait for pets to load
    await expect(page.getByTestId('pets-grid')).toBeVisible();
    await page.waitForSelector('[data-testid^="pet-card-"]');

    // Available filter should be active
    const availableBtn = page.getByTestId('filter-available');
    await expect(availableBtn).toHaveClass(/bg-blue-600/);

    await page.screenshot({ path: `${SCREENSHOT_DIR}/pets-page-available.png`, fullPage: true });
  });

  test('filters pets by pending status', async ({ page }) => {
    await page.goto('/');
    await page.waitForSelector('[data-testid^="pet-card-"]');

    await page.getByTestId('filter-pending').click();

    // Wait for the grid to update
    await page.waitForResponse((resp) => resp.url().includes('findByStatus?status=pending'));
    await page.waitForTimeout(500);

    await page.screenshot({ path: `${SCREENSHOT_DIR}/pets-page-pending.png`, fullPage: true });
  });

  test('filters pets by sold status', async ({ page }) => {
    await page.goto('/');
    await page.waitForSelector('[data-testid^="pet-card-"]');

    await page.getByTestId('filter-sold').click();
    await page.waitForResponse((resp) => resp.url().includes('findByStatus?status=sold'));
    await page.waitForTimeout(500);

    await page.screenshot({ path: `${SCREENSHOT_DIR}/pets-page-sold.png`, fullPage: true });
  });

  test('pet card shows name and status badge', async ({ page }) => {
    await page.goto('/');
    await page.waitForSelector('[data-testid^="pet-card-"]');

    const firstCard = page.locator('[data-testid^="pet-card-"]').first();
    await expect(firstCard).toBeVisible();

    // Should have a name and a status badge
    await expect(firstCard.locator('h2')).toBeVisible();
    await expect(firstCard.locator('span').first()).toBeVisible();
  });
});

test.describe('Pet Detail Page', () => {
  test('navigates to pet detail when clicking a card', async ({ page }) => {
    await page.goto('/');
    await page.waitForSelector('[data-testid^="pet-card-"]');

    await page.locator('[data-testid^="pet-card-"]').first().click();

    await expect(page).toHaveURL(/\/pet\/\d+/);
    await expect(page.getByTestId('pet-detail')).toBeVisible();
    await expect(page.getByTestId('pet-name')).toBeVisible();

    await page.screenshot({ path: `${SCREENSHOT_DIR}/pet-detail-page.png`, fullPage: true });
  });

  test('shows pet details correctly', async ({ page }) => {
    await page.goto('/pet/1');
    await expect(page.getByTestId('pet-detail')).toBeVisible();

    const petName = page.getByTestId('pet-name');
    await expect(petName).toHaveText('Buddy');

    await page.screenshot({ path: `${SCREENSHOT_DIR}/pet-detail-buddy.png`, fullPage: true });
  });

  test('shows error for non-existent pet', async ({ page }) => {
    await page.goto('/pet/9999');
    await expect(page.getByTestId('error')).toBeVisible();

    await page.screenshot({ path: `${SCREENSHOT_DIR}/pet-detail-not-found.png`, fullPage: true });
  });

  test('back link navigates to pets list', async ({ page }) => {
    await page.goto('/pet/1');
    await expect(page.getByTestId('pet-detail')).toBeVisible();

    await page.locator('a', { hasText: '← Back to Pets' }).click();
    await expect(page).toHaveURL('/');
  });
});

test.describe('Inventory Page', () => {
  test('shows the inventory page with stats', async ({ page }) => {
    await page.goto('/inventory');
    await expect(page.locator('h1')).toHaveText('Store Inventory');

    await expect(page.getByTestId('inventory-summary')).toBeVisible();
    await expect(page.getByTestId('inventory-total')).toBeVisible();
    await expect(page.getByTestId('inventory-grid')).toBeVisible();

    await page.screenshot({ path: `${SCREENSHOT_DIR}/inventory-page.png`, fullPage: true });
  });

  test('inventory shows correct total count', async ({ page }) => {
    await page.goto('/inventory');
    const total = page.getByTestId('inventory-total');
    await expect(total).toHaveText('10');
  });

  test('inventory shows available, pending, and sold items', async ({ page }) => {
    await page.goto('/inventory');
    await expect(page.getByTestId('inventory-item-available')).toBeVisible();
    await expect(page.getByTestId('inventory-item-pending')).toBeVisible();
    await expect(page.getByTestId('inventory-item-sold')).toBeVisible();
  });
});

test.describe('Navigation', () => {
  test('navbar links work correctly', async ({ page }) => {
    await page.goto('/');

    // Navigate to Inventory
    await page.locator('nav a', { hasText: 'Inventory' }).click();
    await expect(page).toHaveURL('/inventory');

    // Navigate back to Pets
    await page.getByRole('link', { name: 'Pets', exact: true }).click();
    await expect(page).toHaveURL('/');

    await page.screenshot({ path: `${SCREENSHOT_DIR}/navigation.png`, fullPage: true });
  });

  test('logo link returns to home page', async ({ page }) => {
    await page.goto('/inventory');
    await page.locator('nav a', { hasText: '🐾 PetStore' }).click();
    await expect(page).toHaveURL('/');
  });
});
