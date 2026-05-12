EJERCICIO AUTOMATIZACION E2E - OPCION 1

Sitio: https://www.demoblaze.com/
Framework: Cypress

Ejecucion paso a paso:

1) Instalar dependencias
   npm install

2) Ejecutar solo prueba E2E
   npm run test:e2e

3) (Opcional) Ejecutar modo interactivo
   npm run cy:open
   Luego seleccionar el spec: cypress/e2e/e2e_demoblaze.cy.js

Flujo automatizado:

- Agregar dos productos al carrito:
  1. Samsung galaxy s6
  2. Nokia lumia 1520
- Visualizar carrito
- Completar formulario de compra
- Finalizar compra y validar mensaje de confirmacion

Evidencias:

- Video principal de E2E: entregables/e2e/evidencias/e2e_demoblaze.cy.js.mp4
- Screenshots (si falla): entregables/e2e/evidencias/

Repositorio GitHub (usuario):

- URL esperada: https://github.com/Gabriel2146/Prueba_DEVSU
