/// <reference types="cypress" />

it('first test', () => {
    cy.visit('https://the-internet.herokuapp.com/login')
    cy.get('#username')
        .type('UserTest')
    cy.get('#password')
        .type('anything{enter}')
        cy.get('#flash')
        .should('be.visible', 'Your username is invalid!')
});