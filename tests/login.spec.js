import {test, expect} from '@playwright/test';
import { LoginPage } from '../pages/LoginPage.js';
import userData from '../test-data/user-data.json' assert{type:'json'};

test('ParaBank Valid Login Test', async({page})=>{
    const loginPage = new LoginPage(page);

    await loginPage.navigate()
    await loginPage.login(userData.UserName, userData.password);

    await expect(loginPage.logoutLink).toBeVisible();
    
})