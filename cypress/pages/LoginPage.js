
// Handles authentication actions inside Login modal
class LoginPage {

// Logs in with provided credentials
  login(username, password) {

// Ensure modal is visible
    cy.get("#logInModal").should("be.visible");

    cy.get("#loginusername").clear().type(username);
    cy.get("#loginpassword").clear().type(password);


    cy.contains("button", "Log in").click();

// Logged-in indicator
    cy.get("#logout2", { timeout: 15000 }).should("be.visible");
  }
}

export default LoginPage;