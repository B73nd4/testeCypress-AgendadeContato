    /// <reference types="cypress" />

    describe('Agenda de Contatos', () => {

    beforeEach(() => {
        cy.visit('/')
    })

    /* inclusao */
    describe('Inclusão de contato', () => {

        it('deve incluir um novo contato com sucesso', () => {
            cy.get('input[placeholder="Nome"]').type('Brenda Cristtyny')
            cy.get('input[placeholder="E-mail"]').type('brenda@email.com')
            cy.get('input[placeholder="Telefone"]').type('11999998888')

            cy.get('button.adicionar').click()

            cy.contains('Brenda Cristtyny').should('be.visible')
        })

    })

    /* alteracao */
    describe('Alteração de contato', () => {

        beforeEach(() => {
            cy.get('input[placeholder="Nome"]').type('Ana Souza')
            cy.get('input[placeholder="E-mail"]').type('Ana@email.com')
            cy.get('input[placeholder="Telefone"]').type('55555287')
            cy.get('button.adicionar').click()
            cy.contains('Ana Souza').should('be.visible')
        })

        it('deve alterar o nome de um contato', () => {
            cy.get('button.edit')
                .first()
                .click()

            cy.get('input[placeholder="Nome"]')
                .clear()
                .type('Ana Souza')

            cy.get('button.alterar')
                .click()

            cy.contains('Ana Souza')
                .should('exist')
        })
    })


    /* remocao */
    describe('Remoção de contato', () => {

    beforeEach(() => {

        cy.get('input[placeholder="Nome"]')
            .type('Maria Teste Cypress')

        cy.get('input[placeholder="E-mail"]')
            .type('maria@email.com')

        cy.get('input[placeholder="Telefone"]')
            .type('21977774321')

        cy.get('button.adicionar')
            .click()

        cy.contains('Maria Teste Cypress')
            .should('be.visible')
    })

    it('deve remover um contato com sucesso', () => {

        cy.get('button.delete')
            .last()
            .click()

        cy.contains('Maria Teste Cypress')
            .should('not.exist')
    })
})
    })