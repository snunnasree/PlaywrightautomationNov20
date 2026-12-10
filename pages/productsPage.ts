import {Locator, Page} from '@playwright/test';
import { BasePage } from './basepage';

export class ProductsPage extends BasePage {
private productTitle: Locator;
private productName: Locator;
private addToCartButton: Locator;
private productPrice: Locator;
private removeFromCartButton: Locator;
private shoppingCartlink: Locator;
private hamburgerMenuButton: Locator;
private logoutLink: Locator;
private productList: Locator;
private productImage: Locator;
private productSortDropdown: Locator;

constructor(page: Page) {
    super(page);
    this.productTitle = page.locator('.title');
    this.productName=page.locator('.inventory_item_name');
    this.productPrice=page.locator('.inventory_item_price');
    this.addToCartButton=page.getByText('Add to cart');
    this.removeFromCartButton=page.getByText('Remove');
    this.shoppingCartlink=page.locator('.shopping_cart_link');
    this.hamburgerMenuButton=page.locator('#react-burger-menu-btn');
    this.logoutLink=page.locator('#logout_sidebar_link');
    this.productList=page.locator('.inventory_list');
    this.productImage=page.locator('.inventory_item_img');
    this.productSortDropdown=page.locator('.product_sort_container');

}
// check product page is loading with the title "Products"
async isProductPageLoaded(): Promise<boolean> {
    const text = await this.productTitle.textContent();
    return text?.trim() === 'Products';
}
//add a product to the cart by index
async addProductToCartByIndex(Index: number): Promise<void> {
    //const addToCartButtons = await this.addToCartButton.allTextContents();
    const addToCartButtons = await this.addToCartButton.elementHandles();
    if (Index < addToCartButtons.length) {
        await addToCartButtons[Index].click();
    } else {
        throw new Error(`Invalid product index: ${Index}`);
    }
}
//add a product to the cart by name
async addProductToCartByName(productName: string): Promise<void> {
    const productLocator = this.productList.locator(`.inventory_item_name:has-text("${productName}")`);
    const addToCartButton = productLocator.getByRole('button', { name: 'Add to cart' });
    await addToCartButton.click();
}
//remove a product from the cart by name
async removeProductFromCartByName(productName: string): Promise<void> {
    const productLocator = this.page.locator(`.inventory_item`).filter({ has:this.page.getByText(productName) });
    const removeFromCartButton = productLocator.getByRole('button', { name: 'Remove' });
    await removeFromCartButton.click();
}
//add all products to the cart
async addAllProductsToCart(): Promise<void> {
    const addToCartButtons = await this.addToCartButton.elementHandles();
    for (const button of addToCartButtons) {
        await button.click();
    }
}
//navigate to the shopping cart page
async navigateToShoppingCart(): Promise<void> {
    await this.shoppingCartlink.click();
}
//get number of products in the cart
async getNumberOfProductsInCart(): Promise<number> {
    const cartCount = await this.shoppingCartlink.textContent();
    return cartCount ? parseInt(cartCount.trim()) : 0;
}
//logout from the application
async logout(): Promise<void> {
    await this.hamburgerMenuButton.click();
    await this.logoutLink.click();
}
//sort products by option
async sortProductsBy(option: string): Promise<void> {
    await this.productSortDropdown.selectOption({ label: option });
}
//get  product prices
async getProductPrices(): Promise<number[]> {
    const priceElements = await this.productPrice.elementHandles();
    const prices: number[] = [];
    for (const element of priceElements) {
        const text = await element.textContent();
        const price = parseFloat(text?.replace('$', '').trim() || '0');
        prices.push(price);
        }
        return prices;
    }
}