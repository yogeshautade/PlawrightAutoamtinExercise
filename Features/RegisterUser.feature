Feature: User Registration

  Scenario: Register User Successfully
    Given User launches the browser
    When User navigates to "http://automationexercise.com"
    Then Verify that home page is visible successfully

    When User clicks on "Signup / Login" button
    Then Verify "New User Signup!" is visible

    When User enters name and email address
    And User clicks on "Signup" button
    Then Verify "ENTER ACCOUNT INFORMATION" is visible

    When User fills account information with title, name, email, password and date of birth
    And User selects checkbox "Sign up for our newsletter!"
    And User selects checkbox "Receive special offers from our partners!"

    And User fills address details with first name, last name, company, address, address2, country, state, city, zipcode and mobile number
    And User clicks on "Create Account" button
    Then Verify "ACCOUNT CREATED!" is visible

    When User clicks on "Continue" button
    Then Verify "Logged in as username" is visible

    When User clicks on "Delete Account" button
    Then Verify "ACCOUNT DELETED!" is visible

    And User clicks on "Continue" button