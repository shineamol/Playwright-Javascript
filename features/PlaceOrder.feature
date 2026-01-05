Feature: end to end place order flow

  Background:
    Given user login to the application successfully with valid username "amolsangale@gmail.com" and password "Amol@1234"
  @Smoke
  Scenario: User places an order successfully
    When user add products to the cart
    And click on the cart icon
    Then verify added product in the cart
    And click on checkout button
    When user fill the place order form
    And click on the place order button
    Then verify order placed successfully with message " Thankyou for the order. "
    And verify the product name in the order details
    When user click on the order history page link
    And verify the matching order id in the order table and view that order details in summary page
    Then verify summary page product id is same as the ordered product id