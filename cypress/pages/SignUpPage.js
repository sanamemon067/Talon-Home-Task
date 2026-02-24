
// Handles user registration
class SignupPage {

// Creates a new user account 
  signup(username, password) {

// Wait for modal to be visible
  cy.get("#signInModal").should("be.visible");
    
// Wait until signup modal inputs are visible
    cy.get("#sign-username")
      .should("be.visible")
      .clear()
      .type(username);

    cy.get("#sign-password")
      .should("be.visible")
      .clear()
      .type(password);

// Signup alert (success OR already exists)
    cy.on("window:alert", (text) => {
      expect(text).to.match(/Sign up successful|already exist/);
    });

    cy.contains("button", "Sign up").click();

// Close signup modal manually
    cy.get("#signInModal .close").click();

// Confirm modal closed before proceeding
    cy.get("#signInModal").should("not.be.visible");
  }
}

export default SignupPage;