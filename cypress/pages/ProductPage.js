
// Handles product detail page interactions
class ProductPage {

// Opens selected product and validates product page content
  selectProduct(name) {
    cy.contains(name).should("be.visible").click();

// Verify product details loaded correctly 
    cy.get(".name").should("contain", name);
    cy.get(".price-container").should("be.visible");
    cy.get("#more-information").should("exist");
  }

// Adds current product to cart
  addToCart() {

// Validate alert
    cy.window().then((win) => {
      win.alert = (text) => {
        expect(text).to.contain("Product added");
      };
    });


    cy.contains("Add to cart").click();
  }
}

export default ProductPage;