import { expect, test } from '@playwright/test';

test.describe('kartiksuvarna.me portfolio smoke suite', () => {
  test('renders core profile, optimized images, and downloadable resume without console errors', async ({
    page,
    request,
  }) => {
    const errors: string[] = [];
    page.on('pageerror', (err) => errors.push(err.message));
    page.on('console', (msg) => {
      if (msg.type() === 'error') errors.push(msg.text());
    });

    await page.goto('/');

    await expect(page.getByRole('heading', { level: 1, name: 'Kartik Suvarna' })).toBeVisible();
    await expect(page.getByText('1,000+', { exact: true })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Capgemini' })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Dinesh Enterprises' })).toBeVisible();

    // Verify images load cleanly
    const profileImg = page.getByRole('img', { name: /Portrait of Kartik Suvarna/i });
    await expect(profileImg).toBeVisible();
    const profileWidth = await profileImg.evaluate((el: HTMLImageElement) => el.naturalWidth);
    expect(profileWidth).toBeGreaterThan(0);

    const yetiImg = page.getByRole('img', { name: /Sogeti Yeti mascot/i });
    await yetiImg.scrollIntoViewIfNeeded();
    await expect(yetiImg).toBeVisible();

    // Lightbox opens and closes with Escape
    await page.getByRole('button', { name: /Enlarge photo with the Sogeti Yeti mascot/i }).click();
    await expect(page.getByRole('dialog', { name: /Photo with Sogeti Yeti mascot/i })).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(page.getByRole('dialog')).toBeHidden();

    // Resume PDF asset responds 200 OK
    const resumeResponse = await request.get('/Kartik_Suvarna_QA_Resume.pdf');
    expect(resumeResponse.status()).toBe(200);

    // Split AI skill entries present inside Technical stack
    const stackSection = page.locator('#stack');
    await expect(stackSection.getByText(/Claude/)).toBeVisible();
    await expect(stackSection.getByText(/Microsoft Agent Framework/)).toBeVisible();

    expect(errors).toEqual([]);
  });

  test('persists light/dark theme toggle across reload', async ({ page }) => {
    await page.goto('/');
    const initialTheme = await page.locator('html').getAttribute('data-theme');
    const toggleBtn = page.getByRole('button', { name: /Switch to (dark|light) theme/i }).first();
    await toggleBtn.click();
    const nextTheme = await page.locator('html').getAttribute('data-theme');
    expect(nextTheme).not.toBe(initialTheme);

    await page.reload();
    await expect(page.locator('html')).toHaveAttribute('data-theme', nextTheme ?? 'dark');
  });

  test('interactive AI agent workflow workbench switches stages', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('tab', { name: /Self-Heal/i }).click();
    await expect(page.getByRole('heading', { name: /Stage 4 of 5 — Self-Heal/i })).toBeVisible();

    await page.getByRole('tab', { name: /Guardrails/i }).click();
    await expect(page.getByRole('heading', { name: /Stage 5 of 5 — Guardrails/i })).toBeVisible();
  });

  test('all three QA Lab games are interactive and score cleanly', async ({ page }) => {
    await page.goto('/');
    await page.locator('#qa-lab').scrollIntoViewIfNeeded();

    // 1. Locator Arena
    await page.getByRole('button', { name: /Simulate refactor/i }).click();
    await expect(page.getByText(/After UI refactor/i)).toBeVisible();
    await page.getByRole('button', { name: /page\.getByRole\('button', \{ name: 'Place Order' \}\)/i }).click();
    await expect(page.getByText(/Pass — most resilient choice/i)).toBeVisible();
    await expect(page.getByText(/Score 1\/6/i)).toBeVisible();

    // 2. Spot the Bug
    await page.getByRole('tab', { name: /Spot the Bug/i }).click();
    await page.getByRole('button', { name: 'Increase quantity' }).click();
    await expect(page.getByText('₹499').first()).toBeVisible();
    await page.getByRole('button', { name: /Subtotal lags behind the displayed quantity/i }).click();
    await expect(page.getByText(/Pass — bug confirmed/i)).toBeVisible();

    // 3. Boundary Blitz
    await page.getByRole('tab', { name: /Boundary Blitz/i }).click();
    for (const val of ['17', '18', '65', '66']) {
      await page.getByRole('button', { name: new RegExp(`^${val}\\s`) }).click();
    }
    await page.getByRole('button', { name: 'Check boundaries' }).click();
    await expect(page.getByText(/Pass — exact boundary set/i)).toBeVisible();
  });

  test('renders cleanly on mobile viewport without horizontal overflow', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('/');
    await expect(page.getByRole('heading', { level: 1, name: 'Kartik Suvarna' })).toBeVisible();
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - window.innerWidth
    );
    expect(overflow).toBeLessThanOrEqual(2);
  });
});
