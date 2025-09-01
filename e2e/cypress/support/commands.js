import credencialUser from '../fixtures/credencialUsers.json';

//Realizar el loggeo
Cypress.Commands.add('login',(userType = 'standard_user') => {
    const user = credencialUser[userType];
    cy.get('[data-test="username"]').type(user.username);
    cy.get('[data-test="password"]').type(user.password);
    cy.get('[data-test="login-button"]').click();
});

//Obtener productos disponibles (con botón "Add to cart")
Cypress.Commands.add('getAvailableProducts', () => {
    return cy.get('.inventory_item').then(($products) => {
        const availableProducts = [];    
    $products.each((index, product) => {
        const $product = Cypress.$(product);
        const button = $product.find('button');
        const buttonText = button.text();
        const dataTest = button.attr('data-test') || '';      
    // Verificar si el producto está disponible para agregar
        if (buttonText.includes('Add to cart') && !dataTest.includes('remove')) {
            const productName = $product.find('.inventory_item_name').text().trim();
                availableProducts.push({
                    index: index,
                    name: productName,
                    element: product
                });
        }
    });
    return cy.wrap(availableProducts);
    });
});
//Agregar productos aleatorios disponibles
Cypress.Commands.add('addRandomAvailableProducts', (quantity = 2) => {
    cy.getAvailableProducts().then((availableProducts) => {
        if (availableProducts.length === 0) {
            cy.log('No hay productos disponibles para agregar');
            return;
        };
    //Seleccionar productos aleatorios
        const selectedProducts = [];
        const indicesToSelect = Math.min(quantity, availableProducts.length);
        for (let i = 0; i < indicesToSelect; i++) {
            const randomIndex = Math.floor(Math.random() * availableProducts.length);
            selectedProducts.push(availableProducts[randomIndex]);
            availableProducts.splice(randomIndex, 1);
        };
    //Agregar productos seleccionados
        selectedProducts.forEach((product, i) => {
            cy.get('.inventory_item').eq(product.index).within(() => {
                cy.get('button').contains('Add to cart').click();
                cy.log(`Producto ${i + 1} agregado: ${product.name}`);
            });
        });
    return cy.wrap(selectedProducts.length);
    });
});
//Verificar y agregar productos
Cypress.Commands.add('addSmartProductsToCart', (quantity = 2) => {
    cy.getAvailableProducts().then((availableProducts) => {
        const productsToAdd = Math.min(quantity, availableProducts.length);
    
        if (productsToAdd === 0) {
            cy.log('Todos los productos ya están en el carrito');
            return cy.wrap(0);
        }
        //Agregar productos aleatorios
        const addedProducts = [];
        for (let i = 0; i < productsToAdd && availableProducts.length > 0; i++) {
            const randomIndex = Math.floor(Math.random() * availableProducts.length);
            const product = availableProducts.splice(randomIndex, 1)[0];
      
            cy.get('.inventory_item').eq(product.index).within(() => {
                cy.get('button').click();
                addedProducts.push(product.name);
            });
        }
    cy.log(`Productos agregados: ${addedProducts.join(', ')}`);
    return cy.wrap(productsToAdd);
    });
});