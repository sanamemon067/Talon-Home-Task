
// Handles Cart and Checkout functionality
class CartPage {

// Confirms selected product appears in cart
  verifyProduct(name) {
    cy.contains(name).should("exist");
  }

// Opens checkout modal  
  placeOrder() {
    cy.contains("Place Order").should("be.visible").click();
  }

// Completes purchase form and validates success confirmation  
  completePurchase(orderData) {

// Fill checkout form with test data
    cy.get("#name").type(orderData.name);
    cy.get("#country").type(orderData.country);
    cy.get("#city").type(orderData.city);
    cy.get("#card").type(orderData.card);
    cy.get("#month").type(orderData.month);
    cy.get("#year").type(orderData.year);

// Submit purchase and validate confirmation details    
    cy.contains("Purchase").click();

    cy.contains("Thank you for your purchase").should("be.visible");
    cy.contains("Id:").should("exist");
    cy.contains("Amount:").should("exist");
    cy.contains("Name:").should("exist");

// Close success modal
  cy.contains("OK").should("be.visible").click();

// Wait for success modal container to disappear
cy.get(".sweet-alert").should("not.be.visible");

// Close Place Order modal
cy.get("#orderModal .close").click();
cy.get("#orderModal").should("not.be.visible");
  }
}

export default CartPage;