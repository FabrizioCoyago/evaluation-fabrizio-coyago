
//Flujo completo de compra - Saucedemo
describe('Saucedemo Purchase Flow - Fabrizio Coyago',() =>{

    beforeEach(() => {
        cy.log('Inicio de flujo de compra');
        cy.visit('/');
        cy.login('standard_user'); //Reemplazar por el usuario de prueba a utilizar.
        cy.log('Autenticación de usuario');
        cy.url().should('include','/inventory');
    });
    it('Ejecutar flujo completo de compra 2 items', () => {
    let productsAdded = 0;
        //Agregar productos aleatorios disponibles
        cy.addSmartProductsToCart(2).then((count) => {
            productsAdded = count;
            cy.log(`Se agregaron ${productsAdded} productos al carrito`);
        });
        //Verificar carrito
        if (productsAdded > 0) {
            cy.get('.shopping_cart_badge').should('contain', productsAdded);
            cy.log(`Productos agregados ${productsAdded}`)
        };
        //Completar el flujo de compra...
        cy.get('.shopping_cart_link').click();
        cy.get('[data-test="checkout"]').click();
        //Ingreso de datos para completar compra
        cy.get('[data-test="firstName"]').type('Fabrizio');
        cy.get('[data-test="lastName"]').type('Coyago');
        cy.get('[data-test="postalCode"]').type('171002');
        cy.get('[data-test="continue"]').click();
        cy.get('[data-test="finish"]').click();
        cy.contains('Thank you for your order!').should('be.visible');
        cy.log('Fin de flujo de compra');
    });
});