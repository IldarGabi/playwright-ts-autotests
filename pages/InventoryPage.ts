import { type Page, type Locator } from '@playwright/test';

export class InventoryPage {
    constructor(readonly page: Page) { }

    get title(): Locator {
        return this.page.locator('[data-test="title"]');
    }

    get cartLink(): Locator {
        return this.page.locator('[data-test="shopping-cart-link"]');
    }

    get cartBadge(): Locator {
        return this.page.locator('[data-test="shopping-cart-badge"]');
    }

    async open() {
        await this.page.goto('/inventory.html');
    }

    async addItems(productIds: string[]) {
        for (const productId of productIds) {
            await this.page.locator(`[data-test="add-to-cart-${productId}"]`).click();
        }
    }

    async removeItems(productIds: string[]) {
        for (const productId of productIds) {
            await this.page.locator(`[data-test="remove-${productId}"]`).click();
        }
    }
};


