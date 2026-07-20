import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage.js';
import { TransferFundsPage } from '../pages/TransferFundsPage.js';
import UserData from '../test-data/user-data.json' assert { type: 'json' };

test('Should successfully transfer funds between accounts', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const transferPage = new TransferFundsPage(page);

    await loginPage.navigate();
    await loginPage.login(UserData.UserName, UserData.password);

    await transferPage.clickTransferFunds();
    await transferPage.transferAmount('100'); // $100 transfer karte hain


    await expect(transferPage.successHeader).toHaveText('Transfer Complete!');
    await expect(transferPage.successMessage).toBeVisible();
});