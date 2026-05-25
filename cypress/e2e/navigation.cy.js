describe("Site Navigation Controls", () => {
  beforeEach(() => {
    cy.visit("http://localhost:1234");
  });

  it("navigates to the About section when clicked", () => {
    cy.get('[data-cy="nav-about"]').click();
    cy.hash().should("eq", "#aboutMeContainer");
    cy.get("#aboutMeContainer").should("be.visible");
  });

  it("navigates to the Projects section when clicked", () => {
    cy.get('[data-cy="nav-projects"]').click();
    cy.hash().should("eq", "#projectsContainer");
    cy.get("#projectsContainer").should("be.visible");
  });

  it("navigates to the Contact section when clicked", () => {
    cy.get('[data-cy="nav-contact"]').click();
    cy.hash().should("eq", "#contactContainer");
    cy.get("#contactContainer").should("be.visible");
  });
  
  it("displays project cards correctly", () => {
    cy.get('[data-cy="project-card"]').should("have.length.greaterThan", 0);
  });
});
