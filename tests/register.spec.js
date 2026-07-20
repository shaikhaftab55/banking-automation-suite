import {test, expect} from '@playwright/test';
import {RegisterPage} from '../pages/RegisterPage.js';
import userData from '../test-data/user-data.json' assert { type: 'json' };

test ('paraBank user registration', async({page})=>{

  const registerPage = new RegisterPage(page);
   
  await registerPage.navigate();
  await registerPage.clickRegisterLink();
  await registerPage.registerNewUser(userData);
  await expect (registerPage.successMessage).toBeVisible();


})