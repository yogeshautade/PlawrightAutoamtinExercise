class DashboardPage{
    constructor(page){
         this.page = page;
    this.products = page.locator(".card-body");
    this.productsText = page.locator(".card-body b");
    this.cart =  page.locator("[routerlink*='cart']");
    this.orders = page.locator("button[routerlink*='myorders']");
    }
    async searchProductAddCart(productName){

         const titles= await this.productsText.allTextContents();
         console.log(titles);
        const count = await this.products.count();
        for(let i =0; i < count; ++i){
        if(await this.products.nth(i).locator("b").textContent() === productName){
        //add to cart
        await this.products.nth(i).locator("text= Add To Cart").click();
        break;
        }
    }
        //  await this.page.waitForLoadState('networkidle');
        // const productNames=await this.products.allTextContents();
        //     console.log(productNames);
        //     // print count of product
        //     console.log(await this.products.count());
        //     // add product which has name as ZARA COAT 3
            
        //     for(let i=0;i<await this.products.count();i++){
        //         if(await this.products.nth(i).locator("b").textContent()==productName){
                    
        //            await this.products.nth(i).locator("text= Add To Cart").click();
        //         }
        //     }
        
       }

       async navigateToOrders(){
                await this.orders.click();
    }

     async ClickCart(){
                 // click on cart
                 await this.cart.click();
        }
}
module.exports={DashboardPage};