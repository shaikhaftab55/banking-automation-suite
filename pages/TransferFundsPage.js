export class TransferFundsPage{
    constructor(page){
        this.page=page;


        //locators
        this.transferFundsLink = page.getByRole('link', { name: 'Transfer Funds' });
        this.amountInput = page.locator('input[id="amount"]');
        this.fromAccountSelect = page.locator('select[id="fromAccountId"]');
        this.toAccountSelect = page.locator('select[id="toAccountId"]');
        this.transferButton = page.locator('input[value="Transfer"]');

        // Validation Locators
        this.successHeader = page.locator('h1.title');
        this.successMessage = page.locator('p:has-text("has been transferred from account")');
    }

    //actions
    async clickTransferFunds() {
        await this.transferFundsLink.click();
        await this.amountInput.waitFor({ state: 'visible' });
    }
    async transferAmount(amount) {
        await this.amountInput.fill(amount);
        
        await this.fromAccountSelect.selectOption({ index: 0 });
        await this.toAccountSelect.selectOption({ index: 1 });
        
        await this.transferButton.click();
    }

}