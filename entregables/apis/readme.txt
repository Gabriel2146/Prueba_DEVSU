EJERCICIO APIS - OPCION 1

Base API Demoblaze:
- Signup: https://api.demoblaze.com/signup
- Login: https://api.demoblaze.com/login

Framework: Cypress (cy.request)

Ejecucion paso a paso:

1) Instalar dependencias
   npm install

2) Ejecutar solo pruebas API
   npm run test:api

3) (Opcional) Ejecutar modo interactivo
   npm run cy:open
   Luego seleccionar el spec: cypress/e2e/api_demoblaze.cy.js

Casos implementados:

1. Crear un nuevo usuario en signup
2. Intentar crear un usuario ya existente
3. Usuario y password correcto en login
4. Usuario y password incorrecto en login

Entradas y salidas evaluadas:

- Entradas: username, password
- Salidas:
  - Signup usuario nuevo: respuesta vacia {}
  - Signup usuario existente: errorMessage (This user already exist.)
  - Login correcto: Auth_token
  - Login incorrecto: errorMessage

Evidencias:

- Video principal de APIs: entregables/apis/evidencias/api_demoblaze.cy.js.mp4

Repositorio GitHub (usuario):

- URL esperada: https://github.com/Gabriel2146/Prueba_DEVSU
