describe('DEVSU - Pruebas API Demoblaze (signup/login)', () => {
  const baseApi = 'https://api.demoblaze.com'
  const username = `qa_${Date.now()}_${Math.floor(Math.random() * 1000)}`
  const password = 'Secure123!'

  function getBodyText(body) {
    if (typeof body === 'string') return body
    return JSON.stringify(body)
  }

  it('signup - crear un nuevo usuario', () => {
    cy.request({
      method: 'POST',
      url: `${baseApi}/signup`,
      body: { username, password },
      failOnStatusCode: false
    }).then((response) => {
      expect(response.status).to.eq(200)

      const bodyText = getBodyText(response.body)
      expect(bodyText === '' || bodyText === '{}').to.eq(true)

      cy.log(`Nuevo usuario creado: ${username}`)
    })
  })

  it('signup - intentar crear usuario existente', () => {
    cy.request({
      method: 'POST',
      url: `${baseApi}/signup`,
      body: { username, password },
      failOnStatusCode: false
    }).then((response) => {
      expect(response.status).to.eq(200)

      const bodyText = getBodyText(response.body)
      expect(bodyText).to.contain('This user already exist')
    })
  })

  it('login - usuario y password correcto', () => {
    cy.request({
      method: 'POST',
      url: `${baseApi}/login`,
      body: { username, password },
      failOnStatusCode: false
    }).then((response) => {
      expect(response.status).to.eq(200)

      const bodyText = getBodyText(response.body)
      expect(bodyText).to.contain('Auth_token')
      expect(bodyText.length).to.be.greaterThan(20)
    })
  })

  it('login - usuario y password incorrecto', () => {
    cy.request({
      method: 'POST',
      url: `${baseApi}/login`,
      body: { username, password: `${password}_bad` },
      failOnStatusCode: false
    }).then((response) => {
      expect(response.status).to.eq(200)

      const bodyText = getBodyText(response.body)
      expect(bodyText).to.contain('Wrong password')
    })
  })
})
