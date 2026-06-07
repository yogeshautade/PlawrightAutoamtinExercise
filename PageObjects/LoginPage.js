class LoginPage {
    constructor(page) {
        this.page = page;
        this.username = page.locator("#userEmail");
        this.password = page.locator("#userPassword");
        this.loginBtn = page.locator("#login");
    }
    async goto(url) {
        await this.page.goto(url);
    }
    async ValidLogin(username, password) {
        await this.username.type(username);
        await this.password.type(password);
        await this.loginBtn.click();
        // wait to load product
        await this.page.waitForLoadState('networkidle');
        
    
    }
}
module.exports = { LoginPage };