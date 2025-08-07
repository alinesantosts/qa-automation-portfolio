it('first test', () => {
    cy.visit('https://the-internet.herokuapp.com/login')
    cy.get('#username')
        .type('UserTest')
    cy.get('#password')
        .type('anything{enter}')
    /* cy.get('.radius')
        .click() */
    cy.contains('Your username is invalid!')    
})

it.only('login logouttest', () => {
    cy.visit('https://the-internet.herokuapp.com/login')
    cy.get('#username')
        .type('tomsmith')
    cy.get('#password')
        .type('SuperSecretPassword!{enter}')
    cy.contains('You logged into a secure area!')
    cy.get('.button')
        .contains('Logout')
        .click()
});