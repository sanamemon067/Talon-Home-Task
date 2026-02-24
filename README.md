# Cypress E2E Automation – Laptop Purchase Flow (Demoblaze)

## Overview

This project contains end-to-end automated tests for https://www.demoblaze.com using Cypress.

The objective of this assignment was to automate the essential user flow for purchasing a laptop on an e-commerce website.

The implemented automated scenario covers:

- User account creation (Sign up)
- Login
- Navigating to Laptops category
- Selecting a laptop
- Adding product to cart
- Completing checkout
- Purchase confirmation
- Logout

The framework was built from scratch using Cypress.

---

## Technology Stack

- Cypress
- JavaScript
- Page Object Model (POM)
- Fixtures for test data management

---

## Project Structure

```
Talon-Home-Task/
├── cypress/
│   ├── e2e/                 # Test specifications
│   ├── fixtures/            # Test data (user, product, order details)
│   ├── pages/               # Page Object classes
│   └── support/             # Cypress global configuration
├── cypress.config.js        # Cypress configuration
├── package.json             # Project dependencies
└── README.md                # This file
```

Each major page or functionality is represented by a separate Page Object:

- **HomePage** – navigation actions
- **SignUpPage** – user registration
- **LoginPage** – authentication
- **ProductPage** – product selection
- **CartPage** – checkout and order completion

This design keeps UI locators separate from test logic and improves maintainability.

---

## How to Run the Tests

This guide assumes no prior experience with Cypress.

### 1. Install Prerequisites

Make sure you have:

- Node.js installed (https://nodejs.org)
- Git installed

You can verify installation by running:

```bash
node -v
npm -v
```


---

### 2. Clone the Repository

```bash
git clone https://github.com/sanamemon067/Talon-Home-Task.git
cd Talon-Home-Task
```


---

### 3. Install Project Dependencies

```bash
npm install
```

---

### 4. Open Cypress Test Runner

```bash
npx cypress open
```

Choose E2E Testing, select a browser, and open the test file. The test will run automatically.

---

## Test Scenario Description

The automated test performs the following steps:

1. Opens the Demoblaze homepage  
2. Creates a user account (allows both "Sign up successful" and "already exists")  
3. Logs in with the test account  
4. Navigates to the Laptops category  
5. Selects "Sony vaio i5"  
6. Adds the product to cart  
7. Opens cart and verifies the product is present  
8. Completes the checkout form  
9. Validates purchase confirmation  
10. Closes confirmation modal  
11. Logs out  

---

## Test Design Approach

Because the assignment specified a tight deadline, the focus was placed on the essential happy-path flow:

- Authentication  
- Product selection  
- Checkout  
- Purchase confirmation  

These represent the most critical business functionality of an e-commerce application.

Edge cases and negative scenarios (such as invalid login or removing items from cart) were intentionally excluded to prioritize the core functionality first.

### Design Decisions

- Page Object Model was used to separate UI interactions from test logic.  
- Fixtures were used to store test data and avoid hardcoding values.  
- Assertions were added to validate key steps (login success, product in cart, purchase confirmation).  
- Global exception handling was added to prevent frontend JavaScript errors from failing the test unnecessarily.  

---

## Handling Demo Environment Limitations

Demoblaze has some known limitations:

- Users persist permanently once created  
- Password reset is not supported  
- Occasional frontend JavaScript errors occur after logout  

To ensure test stability:

- A fixed demo user is used  
- Signup accepts both "success" and "already exists"  
- Cypress is configured to ignore uncaught frontend exceptions to avoid false failures

---
## Future Improvements

In a full regression suite, the following scenarios would also be considered:

- Purchasing multiple products  
- Removing items from cart  
- Negative login scenarios  
- Validation of total price calculations  

---
## AI Tool Usage Disclosure

AI tools were used for troubleshooting during development (for example, Cypress configuration assistance and debugging suggestions).

---

Thank you for reviewing this assignment.