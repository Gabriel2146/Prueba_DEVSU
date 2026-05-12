# Prueba Tecnica DEVSU - Automatizacion E2E y APIs

Este repositorio contiene la resolucion de:

- Ejercicio de Automatizacion E2E (Opcion 1)
- Ejercicio de APIs (Opcion 1)

Framework utilizado: Cypress

## Estructura

- `cypress/e2e/e2e_demoblaze.cy.js`: Flujo E2E de compra en Demoblaze.
- `cypress/e2e/api_demoblaze.cy.js`: Pruebas de servicios signup/login.
- `entregables/e2e/readme.txt`
- `entregables/e2e/conclusiones.txt`
- `entregables/apis/readme.txt`
- `entregables/apis/conclusiones.txt`

## Requisitos

- Node.js 18 o superior
- npm

## Instalacion

```bash
npm install
```

## Ejecucion de pruebas

E2E:

```bash
npm run test:e2e
```

API:

```bash
npm run test:api
```

Todas las pruebas:

```bash
npm run cy:run
```

Modo interactivo:

```bash
npm run cy:open
```

## Evidencias

Cypress genera evidencias automaticamente al ejecutar en modo headless:

- Videos: `cypress/videos/`
- Screenshots en fallos: `cypress/screenshots/`

Para entrega, se incluyen copias en:

- `entregables/e2e/evidencias/e2e_demoblaze.cy.js.mp4`
- `entregables/apis/evidencias/api_demoblaze.cy.js.mp4`

## Publicacion en GitHub

1. Crear repositorio publico en GitHub (sugerido: `Prueba_DEVSU`).
2. Configurar remoto y publicar:

```bash
git remote add origin https://github.com/Gabriel2146/Prueba_DEVSU.git
git push -u origin master
```

3. Compartir una sola URL del repositorio con ambos ejercicios:
	`https://github.com/Gabriel2146/Prueba_DEVSU`

## Entrega comprimida

Generar un archivo `.zip` o `.rar` con todo el proyecto, incluyendo scripts y reportes generados.

Ejemplo PowerShell para zip:

```powershell
Compress-Archive -Path * -DestinationPath ..\Prueba_DEVSU_Entrega.zip -Force
```
