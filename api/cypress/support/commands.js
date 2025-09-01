//Aut use api Petstore
Cypress.Commands.add('generateRandomPet',() => {
    const randomId = Math.floor(Math.random() * 10000);
    return {
        id: randomId,
        category: {id: 1, name: "Dogs"},
        name: `Pet${randomId}`,
        photoUrls: ["https://www.bellfor.info/image/catalog/Blog/Blog-Pictures/Zungenhund.jpg"],
        tags:[{id: 1, name: "glutton"}],
        status: "available"
    };
});


