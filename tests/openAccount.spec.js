import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage.js';
import { OpenAccountPage } from '../pages/OpenAccountPage.js';
import UserData from '../test-data/user-data.json' assert { type: 'json' };

test('Should successfully open a new savings account', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const openAccountPage = new OpenAccountPage(page);

    await loginPage.navigate();
    await loginPage.login(UserData.UserName, UserData.password);

    
    await openAccountPage.clickOpenNewAccount();
    await openAccountPage.createAccount('1');

    await expect(openAccountPage.result).toBeVisible();
    await expect(openAccountPage.successMsg).toBeVisible();
});
