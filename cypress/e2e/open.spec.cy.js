describe("Pagina inicial", () => {
  it("contact - success", () => {
    cy.intercept("GET", /google-analytics|analytics|gtag|collect/, {
      statusCode: 204,
    });
    cy.intercept("GET", /fonts|webfont/i, { statusCode: 204 });
    cy.visit("https://www.ceiia.com/", { timeout: 120000 });
    cy.get(':nth-child(3) > [href="/contacts"]').first().click();
    cy.get('[name="name"]').type("Maria");
    cy.get('[name="Email"]').type("maria@test.com");
    cy.get('[name="Phone"]').type("a");
    cy.get('[name="Message"]').type("Test");
    cy.get(
      '[name="wf-form-Contacts-Form"] > .w-checkbox > .w-checkbox-input',
    ).click();
    cy.get(".contacts-form-btn").click();
  });
});
