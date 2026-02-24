
// Represents common navigation actions available on the Demoblaze homepage
class HomePage {

// Opens the application using baseUrl from cypress.config.js   
  visit() {
    cy.visit("/");
  }

// Opens the Sign Up modal
  openSignup() {

// Click the navbar signup button specifically
  cy.get("#signin2").should("be.visible").click();

// Wait for modal to fully appear
  cy.get("#signInModal").should("have.class", "show");
}

// Opens the Login modal
  openLogin() {

// Click navbar login button specifically
  cy.get("#login2").should("be.visible").click();

// Wait until modal is fully shown
  cy.get("#logInModal").should("have.class", "show");
}

// Navigates to the Laptops category
  goToLaptops() {
    cy.contains("Laptops").click();
  }

// Opens the Cart page
  openCart() {
    cy.contains("Cart").click();
  }

// Logs out the current user 
  logout() {
  cy.get("#logout2").should("be.visible").click();
  
// Confirms logged out
  cy.get("#login2").should("be.visible");
}
}

export default HomePage;