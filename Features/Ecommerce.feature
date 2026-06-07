Feature: Ecommerce validations
    Scenario: Place the order
        Given a login to Ecommerce application with "yogeshautade2000@gmail.com" and "Yogesh@123"
        When Add "zara coat 3" to cart
        Then Verify "zara coat 3" displayed in the cart
        When Enter the valid detaild and Place the Order 
        Then Verify order in present in the Order History
        
        