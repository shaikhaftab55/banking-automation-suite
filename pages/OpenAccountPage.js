export class OpenAccountPage{
    constructor(page){
        this.page=page;

        // locators
        this.openNewAccountLink = page.getByRole('link', { name: 'Open New Account' });
        this.accountTypeSelect = page.locator('select[id="type"]');
        this.fromAccountIdSelect = page.locator('select[id="fromAccountId"]');
        this.openAccountButton = page.locator('input[value="Open New Account"]');

        // validation
        this.result = page.locator('div[id="openAccountResult"]');
        this.successMsg = page.locator("//h1[text()='Account Opened!']");
    }

    //actions

    async navigate (){
        await this.page.goto('./');
    }

    async clickOpenNewAccount() {
        await this.openNewAccountLink.click();
    }

    async createAccount(accountType){
        await this.accountTypeSelect.selectOption({value:accountType});
        await this.fromAccountIdSelect.selectOption({index:0});
        await this.openAccountButton.click();
    }


}