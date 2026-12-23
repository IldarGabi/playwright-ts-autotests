import { test, expect } from '../fixtures/pagesFixture';

test.use({ storageState: 'playwright/.auth/user.json' });

test('Оформление заказа', { tag: '@smoke' }, async ({ inventoryPage, cartPage, checkoutPage }) => {
    await test.step('Добавить товар в корзину', async () => {
        await inventoryPage.open();
        await inventoryPage.addItems(['sauce-labs-backpack']);
        await expect(inventoryPage.cartBadge).toHaveText('1');
    });

    await test.step('Перейти к оформлению', async () => {
        await inventoryPage.cartLink.click();
        await expect(cartPage.getItem('Sauce Labs Backpack')).toBeVisible();
        await cartPage.checkoutBtn.click();
    });

    await test.step('Заполнить данные покупателя', async () => {
        await checkoutPage.fillCustomerInfo({ firstName: 'Ivan', lastName: 'qa', postalCode: '123' });
    });

    await test.step('Завершить заказ', async () => {
        await expect(checkoutPage.totalAmountLabel).toHaveText('Total: $32.39');
        await checkoutPage.finishBtn.click();
        await expect(checkoutPage.completeTitle).toHaveText('Thank you for your order!');
    });
});