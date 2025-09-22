import { test as base } from '@playwright/test';
import { HomePage } from '../psw-site-tests/src/pages/home-page';

export const test = base.extend<{
homePage: HomePage;
    
    
}>({
    homePage: async ({ page }, use) => {
        const homePage = new HomePage(page);
        await use(homePage);
    }
});