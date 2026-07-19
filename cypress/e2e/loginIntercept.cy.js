describe('OrangeHRM Login Feature with Intercept', () => {

    beforeEach(() => {
        cy.visit('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')
        cy.fixture('loginData').as('data')
    })

    // TC01
    it('TC01 - Login Valid', function () {

        cy.intercept('POST', '**/auth/validate').as('login')

        cy.get('input[name="username"]').type(this.data.validUsername)
        cy.get('input[name="password"]').type(this.data.validPassword)
        cy.get('button[type="submit"]').click()

        cy.wait('@login').its('response.statusCode').should('eq', 200)

        cy.url().should('include', '/dashboard')
        cy.contains('Dashboard').should('be.visible')

    })

    // TC02
    it('TC02 - Username Kosong', function () {

        cy.intercept('POST', '**/auth/validate').as('loginRequired')

        cy.get('input[name="password"]').type(this.data.validPassword)
        cy.get('button[type="submit"]').click()

        cy.contains('Required').should('be.visible')

    })

    // TC03
    it('TC03 - Password Kosong', function () {

        cy.intercept('POST', '**/auth/validate').as('loginPassword')

        cy.get('input[name="username"]').type(this.data.validUsername)
        cy.get('button[type="submit"]').click()

        cy.contains('Required').should('be.visible')

    })

    // TC04
    it('TC04 - Username Salah', function () {

        cy.intercept('POST', '**/auth/validate').as('invalidUsername')

        cy.get('input[name="username"]').type(this.data.invalidUsername)
        cy.get('input[name="password"]').type(this.data.validPassword)
        cy.get('button[type="submit"]').click()

        cy.wait('@invalidUsername')

        cy.contains('Invalid credentials').should('be.visible')

    })

    // TC05
    it('TC05 - Password Salah', function () {

        cy.intercept('POST', '**/auth/validate').as('invalidPassword')

        cy.get('input[name="username"]').type(this.data.validUsername)
        cy.get('input[name="password"]').type(this.data.invalidPassword)
        cy.get('button[type="submit"]').click()

        cy.wait('@invalidPassword')

        cy.contains('Invalid credentials').should('be.visible')

    })

    // TC06
    it('TC06 - Username dan Password Salah', function () {

        cy.intercept('POST', '**/auth/validate').as('invalidCredential')

        cy.get('input[name="username"]').type(this.data.invalidUsername)
        cy.get('input[name="password"]').type(this.data.invalidPassword)
        cy.get('button[type="submit"]').click()

        cy.wait('@invalidCredential')

        cy.contains('Invalid credentials').should('be.visible')

    })

    // TC07
    it('TC07 - Forgot Password', () => {

        cy.intercept('GET', '**/requestPasswordResetCode').as('forgotPassword')

        cy.contains('Forgot your password?').click()

        cy.wait('@forgotPassword')

        cy.url().should('include', 'requestPasswordResetCode')
        cy.contains('Reset Password').should('be.visible')

    })

    // TC08
    it('TC08 - Dashboard Request', function () {

        cy.intercept('GET', '**/dashboard/**').as('dashboard')

        cy.get('input[name="username"]').type(this.data.validUsername)
        cy.get('input[name="password"]').type(this.data.validPassword)
        cy.get('button[type="submit"]').click()

        cy.wait('@dashboard')

        cy.contains('Dashboard').should('be.visible')

    })

})