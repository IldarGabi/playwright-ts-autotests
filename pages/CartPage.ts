import { type Page, type Locator } from '@playwright/test';

export class CartPage {
    constructor(readonly page: Page) { }

    get items(): Locator {
        return this.page.locator('[data-test="inventory-item"]');
    }

    get checkoutBtn(): Locator {
        return this.page.locator('[data-test="checkout"]');
    }

    get continueShoppingBtn(): Locator {
        return this.page.locator('[data-test="continue-shopping"]');
    }

    getItem(name: string): Locator {
        return this.items.filter({
            has: this.page.locator('[data-test="inventory-item-name"]', { hasText: name }),
        });
    }

    async checkout(): Promise<void> {
        await this.checkoutBtn.click();
    }
}