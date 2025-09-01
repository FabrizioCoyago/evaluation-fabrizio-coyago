PUEBAS END-TO-END - SAUCEDEMO 
==========================================================
NOMBRE: Fabrizio Coyago
FECHA: 09 de septiembre del 2025
FRAMEWORK: Cypress 13.6.4

DESCRIPCION
------------

Pruebas automatizadas para el flujo completo de compra en SAUCEDEMO
URL: https://www.saucedemo.com/


CREDENCIALES
--------------
Las credenciales se gestionan con el archivo:
cypress/fixtures/credencialUsers.json

USUARIOS DE PRUEBA:
- standard_user
- locked_out_user
- problem_user
- performance_glitch_user
- error_user
- visual_user


ESTRUCTURA DE ARCHIVOS
-----------------------
e2e/
|-- cypress/
|	/-- downloads/
|	/-- e2e/
|		└- saucedemo_purchase.cy.js
|	/-- fixtures/
|		└- credencialUsers.json
|	/-- reports/
|	/-- support/
|		|- commands.js
|		└- e2e.js
|	/-- videos
|-- cypress.config.js
|-- package.json
|-- README.txt
|-- CONCLUCIONES.txt


DEPENDENCIAS
------------------
- Node.js: v18+
- npm: 9+
- Cypress: 13.6.4

EJECUCION POR LINEA DE COMANDOS
--------------------------------
# Ejecutar desde cmd en la ruta donde se descomprime el paquete
npx cypress run

# Luego de la ejecución, verificar en la linea de comandos el resultado y tambien los reportes de la ruta: /reports y tambien el video que se genera dentro de la ruta: /reports/videos

EJECUCION VISUAL
--------------------------------
# Ejecutar desde cmd en la ruta donde se descomprime el paquete:
npx cypress open

# En la interfaz seguir los siguientes pasos:
1. Seleccionar "E2E Testing"
2. Elegir el navegador disponible
3. En la sección "Specs" dar clic en "saucedemo_purchase.cy.js"
4. Verificar la ejecución en la interfaz gráfica