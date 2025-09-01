const { defineConfig } = require("cypress");

module.exports = defineConfig({
    e2e: {
        setupNodeEvents(on, config){
            require('cypress-mochawesome-reporter/plugin')(on);
            //return config;
        },
        baseUrl: 'https://www.saucedemo.com',
        viewportWidth: 1280,
        viewportHeight: 720,
        defaultCommandTimeout: 10000,
        specPattern: "cypress/e2e/**/*.cy.js",
        supportFile: "cypress/support/e2e.js",
        fixturesFolder: "cypress/fixtures",
        video: true,
        downloadsFolder: "cypress/downloads"
    },
    reporter: 'cypress-mochawesome-reporter',
    reporterOptions: {
        reportDir: 'cypress/reports',
        html: true,
        json: false
    },
});