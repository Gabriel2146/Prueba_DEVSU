describe('DEVSU - Automatizacion E2E Demoblaze', () => {
  const productA = 'Samsung galaxy s6'
  const productB = 'Nokia lumia 1520'
  const purchaseData = {
    name: 'QA Devsu',
    country: 'Ecuador',
    city: 'Quito',
    card: '4111111111111111',
    month: '05',
    year: '2026'
  }

  function addProductToCart(productName) {
    cy.contains('.card-title a', productName).should('be.visible').click()

    cy.contains('a', 'Add to cart').should('be.visible').click()
    cy.on('window:alert', (alertText) => {
      expect(alertText).to.eq('Product added')
    })

    cy.contains('a', 'Home').click()
  }

  it('agrega dos productos, visualiza carrito, completa formulario y finaliza compra', () => {
    cy.visit('/')

    addProductToCart(productA)
    addProductToCart(productB)

    cy.contains('#cartur', 'Cart').click()

    cy.contains('td', productA).should('exist')
    cy.contains('td', productB).should('exist')

    cy.contains('button', 'Place Order').should('be.visible').click()

    cy.get('#name').type(purchaseData.name)
    cy.get('#country').type(purchaseData.country)
    cy.get('#city').type(purchaseData.city)
    cy.get('#card').type(purchaseData.card)
    cy.get('#month').type(purchaseData.month)
    cy.get('#year').type(purchaseData.year)

    cy.contains('button', 'Purchase').click()

    cy.get('.sweet-alert h2').should(
      'contain.text',
      'Thank you for your purchase!'
    )
    cy.get('.sweet-alert .confirm').click()

    cy.get('.sweet-alert').should('not.be.visible')
    cy.url().should('include', 'cart.html')
  })
})
