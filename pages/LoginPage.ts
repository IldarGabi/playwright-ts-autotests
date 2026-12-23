import { type Page, type Locator } from '@playwright/test';

export class LoginPage {

    constructor(readonly page: Page) { }

    get userNameInput(): Locator {
        return this.page.locator('[data-test="username"]');
    }

    get passwordInput(): Locator {
        return this.page.locator('[data-test="password"]');
    }

    get loginBtn(): Locator {
        return this.page.locator('[data-test="login-button"]');
    }

    get errorText(): Locator {
        return this.page.locator('[data-test="error"]');
    }

    async open(): Promise<void> {
        await this.page.goto('/');
    }
    async login(username: string, password: string): Promise<void> {
        await this.userNameInput.fill(username);
        await this.passwordInput.fill(password);
        await this.loginBtn.click();
    }
}
