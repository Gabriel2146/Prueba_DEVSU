Cypress.on('uncaught:exception', () => {
  // Evita fallas por errores de terceros de la app bajo prueba.
  return false
})
