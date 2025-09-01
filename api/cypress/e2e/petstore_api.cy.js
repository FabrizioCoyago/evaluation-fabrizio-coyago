describe('PetStore API Test', () => {
    let petId;
    const petName = "Scott";
    const petNameUp = "Tom";
    it('01. Crear de mascota',() => {
        cy.request({
            method:'POST',
            url:'./pet',
            body: {
                id: Math.floor(Math.random() * 10000),
                category: {id: 1, name:"Dogs"},
                name: petName,
                photoUrls: ["https://www.bellfor.info/image/catalog/Blog/Blog-Pictures/Zungenhund.jpg"],
                tags: [{id: 1, name: "glutton"}],
                status: "available"
            }
                }).then((response) => {
                    petId = response.body.id;
                    cy.log(`Mascota ingresada - ID ${petId}`)
        });
    });
    it('02. Buscar mascota', ()=> {
        const maxRetries = 5;
        let attemps = 0; 
        function getPetRetry() {
        attemps++;
            cy.request({
                method: 'GET',
                url:`/pet/${petId}`,
                failOnStatusCode: false})
            .then((response) => {
            if (response.status === 200) {
                expect(response.status).to.eq(200);
                expect(response.body.id).to.eq(petId);
                expect(response.body.name).to.eq(petName);
            } else if (attemps < maxRetries) {
                cy.wait(1000);
                getPetRetry();
            } else {
                throw new Error(`No existe mascota ${petId} se reintento ${maxRetries}`);
            }
            
            });
        }
    getPetRetry();
    });
    it('03. Actualizar mascota', ()=>{
        cy.request({
            method: 'POST',
            url: './pet', 
            body: {
                id: petId,
                category: {id: 1, name:"Dogs"},
                name: petNameUp,
                photoUrls: ["https://www.bellfor.info/image/catalog/Blog/Blog-Pictures/Zungenhund.jpg"],
                tags: [{id: 1, name: "glutton"}],
                status: "sold"
            }
            }).then((response) => {
                expect(response.status).to.eq(200);
                expect(response.body.id).to.eq(petId);
                expect(response.body.name).to.eq(petNameUp);
        });
    });
    it('04. Consulta mascota por estado (sold)', ()=>{
        cy.request({
            method: 'GET',
            url: '/pet/findByStatus',
            qs: {status: 'sold'}    
        })
            .then((response) => {
            expect(response.status).to.eq(200);
            expect(response.body).to.be.an('array');
        });
    }); 
});