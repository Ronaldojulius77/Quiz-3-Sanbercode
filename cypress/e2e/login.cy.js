describe('OrangeHRM Login Feature', () => {

    beforeEach(() => {
        cy.visit('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')
        cy.fixture('loginData').as('data')
    })

    // TC01
    it('Login menggunakan username dan password valid', function () {

        cy.get('input[name="username"]').type(this.data.validUsername)
        cy.get('input[name="password"]').type(this.data.validPassword)
        cy.get('button[type="submit"]').click()

        cy.url().should('include','dashboard')
        cy.contains('Dashboard').should('be.visible')

    })

    // TC02
    it('Login tanpa username', function (){

        cy.get('input[name="password"]').type(this.data.validPassword)
        cy.get('button[type="submit"]').click()

        cy.contains('Required').should('be.visible')

    })

    // TC03
    it('Login tanpa password', function(){

        cy.get('input[name="username"]').type(this.data.validUsername)
        cy.get('button[type="submit"]').click()

        cy.contains('Required').should('be.visible')

    })

    // TC04
    it('Login tanpa username dan password', ()=>{

        cy.get('button[type="submit"]').click()

        cy.contains('Required').should('be.visible')

    })

    // TC05
    it('Username salah Password benar', function(){

        cy.get('input[name="username"]').type(this.data.invalidUsername)
        cy.get('input[name="password"]').type(this.data.validPassword)
        cy.get('button[type="submit"]').click()

        cy.contains('Invalid credentials').should('be.visible')

    })

    // TC06
    it('Username benar Password salah', function(){

        cy.get('input[name="username"]').type(this.data.validUsername)
        cy.get('input[name="password"]').type(this.data.invalidPassword)
        cy.get('button[type="submit"]').click()

        cy.contains('Invalid credentials').should('be.visible')

    })

    // TC07
    it('Username salah Password salah', function(){

        cy.get('input[name="username"]').type(this.data.invalidUsername)
        cy.get('input[name="password"]').type(this.data.invalidPassword)
        cy.get('button[type="submit"]').click()

        cy.contains('Invalid credentials').should('be.visible')

    })

    // TC08
    it('Username menggunakan huruf kecil', function(){

        cy.get('input[name="username"]').type('admin')
        cy.get('input[name="password"]').type(this.data.validPassword)
        cy.get('button[type="submit"]').click()

        cy.contains('Invalid credentials').should('be.visible')

    })

    // TC09
    it('Password menggunakan huruf besar', function(){

        cy.get('input[name="username"]').type(this.data.validUsername)
        cy.get('input[name="password"]').type('ADMIN123')
        cy.get('button[type="submit"]').click()

        cy.contains('Invalid credentials').should('be.visible')

    })

    // TC10
    it('Username mengandung spasi', function(){

        cy.get('input[name="username"]').type(' Admin ')
        cy.get('input[name="password"]').type(this.data.validPassword)
        cy.get('button[type="submit"]').click()

        cy.contains('Invalid credentials').should('be.visible')

    })

    // TC11
    it('Klik Forgot Password', ()=>{

        cy.contains('Forgot your password?').click()

        cy.url().should('include','requestPasswordResetCode')
        cy.contains('Reset Password').should('be.visible')

    })

    // TC12
    it('Password field bertipe password', ()=>{

        cy.get('input[name="password"]')
          .should('have.attr','type','password')

    })

})