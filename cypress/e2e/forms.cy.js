describe("Contact Form Behavior", () => {
  beforeEach(() => {
    cy.visit("http://localhost:1234");
  });

  it("displays validation errors when submitting an empty form", () => {
    cy.get('[data-cy="submit-btn"]').click();
    cy.get('[data-cy="email-error"]').should("contain", "Email is required");
    cy.get('[data-cy="message-error"]').should("contain", "Message cannot be empty");
  });

  it("displays an error for invalid email format", () => {
    cy.get('[data-cy="email-input"]').type("invalid-email");
    cy.get('[data-cy="message-input"]').type("Valid message body");
    cy.get('[data-cy="submit-btn"]').click();
    
    cy.get('[data-cy="email-error"]').should("contain", "valid email address");
    cy.get('[data-cy="message-error"]').should("be.empty");
  });

  it("tracks character count correctly", () => {
    cy.get('[data-cy="message-input"]').type("Hello world");
    cy.get('[data-cy="char-count"]').should("contain", "11/300");
  });

  it("shows success alert and resets on valid submission", () => {
    const stub = cy.stub();
    cy.on('window:alert', stub);

    cy.get('[data-cy="email-input"]').type("test@example.com");
    cy.get('[data-cy="message-input"]').type("This is a test message.");
    cy.get('[data-cy="submit-btn"]').click().then(() => {
      expect(stub.getCall(0)).to.be.calledWith("Form validation passed successfully!");
    });
    
    cy.get('[data-cy="email-input"]').should("have.value", "");
    cy.get('[data-cy="message-input"]').should("have.value", "");
    cy.get('[data-cy="char-count"]').should("contain", "0/300");
  });
});
