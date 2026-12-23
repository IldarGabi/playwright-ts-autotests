import { type Page, type Locator } from '@playwright/test';

export type CustomerInfo = {
    firstName: string;
    lastName: string;
    postalCode: string;
};

export class CheckoutPage {

    constructor(readonly page: Page) { }

    get firstNameInput(): Locator {
        return this.page.locator('[data-test="firstName"]');
    }

    get lastNameInput(): Locator {
        return this.page.locator('[data-test="lastName"]');
    }

    get postalCodeInput(): Locator {
        return this.page.locator('[data-test="postalCode"]');
    }

    get cancelBtn(): Locator {
        return this.page.locator('[data-test="cancel"]');
    }

    get continueBtn(): Locator {
        return this.page.locator('[data-test="continue"]');
    }

    get totalAmountLabel(): Locator {
        return this.page.locator('[data-test="total-label"]');
    }

    get finishBtn(): Locator {
        return this.page.locator('[data-test="finish"]');
    }

    get completeTitle(): Locator {
        return this.page.locator('[data-test="complete-header"]');
    }

    async fillCustomerInfo(customerData: CustomerInfo): Promise<void> {
        await this.firstNameInput.fill(customerData.firstName);
        await this.lastNameInput.fill(customerData.lastName);
        await this.postalCodeInput.fill(customerData.postalCode);
        await this.continueBtn.click();
    }
}
