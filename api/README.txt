PUEBAS API - PETSTORE 
==========================================================
NOMBRE: Fabrizio Coyago
FECHA: 09 de septiembre del 2025
FRAMEWORK: Cypress 13.6.4

DESCRIPCION
------------

Pruebas automatizadas para API REST de petstore
URL: https://petstore.swagger.io/v2


ENPOINTS PROBADOS
------------------
1. /pet method 			POST -> Crear mascota
2. /pet/{petId}			GET	 -> Consultar mascota
3. /pet					PUT  -> Actualizar mascota
4. /pet/findByStatus	GET  -> Consultar por estados


FLUJO PROBADO
--------------
1. Cración de una mascota
2. Consulta de mascota creada
3. Actualizacion de nombre y estado de la mascota
4. Verificación del cambio de estado de la mascota


ESTRUCTURA DE ARCHIVOS
-----------------------
api/
|-- cypress/
|	/-- downloads/
|	/-- e2e/
|		└- petstore_api.cy.js
|	/-- fixtures/
|	/-- reports/
|	/-- support/
|		|- commands.js
|		└- e2e.js
|	/-- videos
|-- cypress.config.js
|-- package.json
|-- README.txt
|-- concluciones.txt


DEPENDENCIAS
------------------
- Node.js: v18+
- npm: 9+
- Cypress: 13.6.4

EJECUCION POR LINEA DE COMANDOS
--------------------------------
# Ejecutar desde cmd en la ruta donde se descomprime el paquete
npm run test:api

# Luego de la ejecución, verificar en la linea de comandos el resultado y tambien los reportes de la ruta: /cypress/videos

EJECUCION VISUAL
--------------------------------
# Ejecutar desde cmd en la ruta donde se descomprime el paquete:
npm run test:api:open

# En la interfaz seguir los siguientes pasos:
1. Seleccionar "E2E Testing"
2. Elegir el navegador disponible
3. En la sección "Specs" dar clic en "petstore_api.cy.js"
4. Verificar la ejecución en la interfaz gráfica