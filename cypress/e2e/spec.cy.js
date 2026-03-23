describe('Validate the Login Functionality', () => {
  it('validate valid login credentials', () => {
    cy.visit('https://www.saucedemo.com/');
    cy.get('[data-test="username"]').type('standard_user');
    cy.get('[data-test="password"]').type('secret_sauce');
    cy.get('[data-test="login-button"]').click();
    cy.url().should('include','/inventory.html');
  })
  it('validate invalid login credentials',()=>{
    cy.visit('https://www.saucedemo.com/');
    cy.get('[data-test="username"]').type('invalid_user');
    cy.get('[data-test="password"]').type('invalid_password');
    cy.get('[data-test="login-button"]').click();
    cy.get('[data-test="error"]').should('be.visible')
    .and('contain','Username and password do not match any user in this service');
  })
  it('validate lockedout user login credentials',()=>{
    cy.visit('https://www.saucedemo.com/');
    cy.get('[data-test="username"]').type('locked_out_user');
    cy.get('[data-test="password"]').type('secret_sauce');
    cy.get('[data-test="login-button"]').click();
    cy.get('[data-test="error"]').should('be.visible')
    .and('contain','Sorry, this user has been locked out.');
    
  })
  it('validate Missing username ',()=>{
    cy.visit('https://www.saucedemo.com/');
    cy.get('[data-test="password"]').type('secret_sauce');
    cy.get('[data-test="login-button"]').click();
    cy.get('[data-test="error"]').should('be.visible')
    .and('contain','Username is required');
  })
  it('validate Missing password',()=>{
    cy.visit('https://www.saucedemo.com/');
    cy.get('[data-test="username"]').type('standard_user');
    cy.get('[data-test="login-button"]').click();
    cy.get('[data-test="error"]').should('be.visible')
      .and('contain','Password is required');
  })
  it('validate login with performance glitch user',()=>{
    cy.visit('https://www.saucedemo.com/');
    cy.get('[data-test="username"]').type('performance_glitch_user');
    cy.get('[data-test="password"]').type('secret_sauce');
    cy.get('[data-test="login-button"]').click();
    cy.url().should('include','/inventory.html');
    //validate the inventory items eventually appear 
    cy.get('.inventory_item',{timeout:10000}).should('have.length.greaterThan',0);
  })

})