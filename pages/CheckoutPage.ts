import { type Page, type Locator } from '@playwright/test';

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

    get finishBtn(): Locator {
        return this.page.locator('[data-test="finish"]');
    }

    get completeTitle(): Locator {
        return this.page.locator('[data-test="complete-header"]');
    }

    async fillCustomerInfo(firstName: string, lastName: string, postalCode: string): Promise<void> {
        await this.firstNameInput.fill(firstName);
        await this.lastNameInput.fill(lastName);
        await this.postalCodeInput.fill(postalCode);
        await this.continueBtn.click();
    }
}
