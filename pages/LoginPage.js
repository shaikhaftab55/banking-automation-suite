import { expect } from '@playwright/test';

export class LoginPage  {

    constructor(page){
        this.page = page;

        //Locators
        this.usernameInput = page.locator('input[name="username"]');
        this.passwordInput = page.locator('input[name="password"]');
        this.loginButton = page.locator('input[value="Log In"]');

        //verify loginButton
        this.logoutLink = page.getByRole('link', {name:'Log Out'})
    }

    //Actions

    async navigate(){
        await this.page.goto('./');
    }

    async login(username,password){
        await this.usernameInput.fill(username);
        await this.passwordInput.fill(password);
        await this.loginButton.click();
    }


}