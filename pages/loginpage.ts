import {Locator, Page} from '@playwright/test';
import { BasePage } from './basepage';
import { getCredentials } from '../utils/auth';
export class LoginPage extends BasePage {
    private usernameInput: Locator;
    private passwordInput: Locator;
    private loginButton: Locator;
    private errorMessage: Locator;
    private swagelabsLogo: Locator;

    constructor(page: Page) {
        super(page);
        this.usernameInput = page.locator('#user-name');
        this.passwordInput = page.locator('#password');
       // this.loginButton = page.locator('#login-button');
        this.loginButton = page.getByRole('button', { name: 'Login' });
        this.errorMessage = page.locator('[data-test="error"]');
        //this.swagelabsLogo = page.locator('.login_logo');
        this.swagelabsLogo = page.getByText('Swag Labs');
        
    }

    async login(usertype: string): Promise<void> {
        const credentials = getCredentials(usertype);
        await this.usernameInput.fill(credentials.username);
        await this.passwordInput.fill(credentials.password);
        await this.loginButton.click();
    }
    async getErrorMessage(): Promise<string> {
        return await this.errorMessage.textContent() || '';
    }
    async isSwagelabsLogoVisible(): Promise<boolean> {
        return await this.swagelabsLogo.isVisible();
    }

}   
