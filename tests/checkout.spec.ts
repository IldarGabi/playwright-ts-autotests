import { test, expect } from '../fixtures/pagesFixture';

test.use({ storageState: 'playwright/.auth/user.json' });

test('Оформление заказа', { tag: '@smoke' }, async ({ inventoryPage, cartPage, checkoutPage }) => {
    await test.step('Добавить товар в корзину', async () => {
        await inventoryPage.open();
        await inventoryPage.addItems(['sauce-labs-backpack']);
    });

    await test.step('Перейти к оформлению', async () => {
        await inventoryPage.cartBadge.click();
        cartPage.getItem('sauce-labs-backpack');
        await cartPage.checkoutBtn.click();
    });

    await test.step('Заполнить данные покупателя', async () => {
        await checkoutPage.fillCustomerInfo('Ivan', 'qa', '123');
    });

    await test.step('Завершить заказ', async () => {
        await checkoutPage.finishBtn.click();
        await expect(checkoutPage.completeTitle).toHaveText('Thank you for your order!');
    });
});