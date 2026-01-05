Feature: User login and user register

    Background:
        Given  user is on login page
    @Regression
    Scenario: login with valid credentials
        When user enters username "amolsangale@gmail.com" and password "Amol@1234"
        Then user should be redirected to the product page
    @Regression
    Scenario: register the new user
        When user click on register link
        Then fill the new user registration form
        And click on register button
        Then user should see the "Account Created Successfully" message
