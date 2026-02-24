
// Import all Page Objects
import HomePage from "../pages/HomePage";
import SignupPage from "../pages/SignUpPage";
import LoginPage from "../pages/LoginPage";
import ProductPage from "../pages/ProductPage";
import CartPage from "../pages/CartPage";

describe("Laptop purchase using fixtures", () => {

// Initialize Page Object instances
  const home = new HomePage();
  const signup = new SignupPage();
  const login = new LoginPage();
  const product = new ProductPage();
  const cart = new CartPage();

// Variable to store fixture data
  let data;

// Load fixture BEFORE tests start
  before(() => {
    cy.fixture("testData").then((testData) => {
      data = testData;

// Open application homepage
    home.visit();

// Assertions to confirm app loaded correctly
    cy.url().should("include", "demoblaze");
    cy.title().should("eq", "STORE");

// Create new user account using fixture password
    home.openSignup();
    signup.signup(data.user.username, data.user.password);
  });
});

  it("Completes laptop purchase using fixture data", () => {

  // Login using previously created user
    home.visit();
    home.openLogin();
    login.login(data.user.username, data.user.password);

  // Navigate to Laptops category
    home.goToLaptops();

  // Select product defined in fixture
    product.selectProduct(data.product.name);

  // Add selected product to cart
    product.addToCart();

  // Open cart and verify product exists
    home.openCart();
    cart.verifyProduct(data.product.name);

  // Start checkout process
    cart.placeOrder();

  // Complete purchase using order data from fixture
    cart.completePurchase(data.order);

// Logout after purchase
    home.logout();
  });
});