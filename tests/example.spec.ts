import { test, expect } from '@playwright/test';

test.describe('Example Test Suite', () => {
    test('should display the correct title', async ({ page }) => {
        await page.goto('https://profitsoft.dev/');
        const title = await page.title();
        expect(title).toBe('Example Domain');
    });
});