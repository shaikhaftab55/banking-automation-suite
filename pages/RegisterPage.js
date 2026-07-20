import {expect} from '@playwright/test';
export class RegisterPage {
    constructor(page){
        this.page = page;

        //Locators
        this.registerLink = page.getByRole('link', {name:'Register'});
        this.firstNameInput = page.locator('input[id="customer.firstName"]');
        this.lastNameInput = page.locator('input[id="customer.lastName"]');
        this.addressInput = page.locator('input[id="customer.address.street"]');
        this.cityInput = page.locator('input[id="customer.address.city"]');
        this.stateInput = page.locator('input[id="customer.address.state"]');
        this.zipCodeInput = page.locator('input[id="customer.address.zipCode"]');
        this.phoneInput = page.locator('input[id="customer.phoneNumber"]');
        this.ssnInput = page.locator('input[id="customer.ssn"]');
        this.usernameInput = page.locator('input[id="customer.username"]');
        this.passwordInput = page.locator('input[id="customer.password"]');
        this.confirmPasswordInput = page.locator('input[id="repeatedPassword"]');
        this.registerButton = page.locator('input[value="Register"]');
        this.successMessage = page.locator('p:has-text("Your account was created successfully.")');
    }

    //Actions
    async navigate(){
        await this.page.goto('./');
    }

    async clickRegisterLink(){
        await this.registerLink.click();
    }

    async registerNewUser(userData) {
    await this.firstNameInput.fill(userData.firstName);
    await this.lastNameInput.fill(userData.lastName);
    await this.addressInput.fill(userData.address);
    await this.cityInput.fill(userData.city);
    await this.stateInput.fill(userData.state);
    await this.zipCodeInput.fill(userData.zipCode);
    await this.phoneInput.fill(userData.phone);
    await this.ssnInput.fill(userData.ssn);
    await this.usernameInput.fill(userData.UserName);
    await this.passwordInput.fill(userData.password);
    await this.confirmPasswordInput.fill(userData.password);
    await this.registerButton.click();
  }

}