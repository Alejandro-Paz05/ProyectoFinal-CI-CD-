# CI Pipeline Project - Node.js + Express

Aplicación Node.js con Express.js para contar palabras en archivos. Incluye un servidor web en localhost y pipeline CI/CD completo con GitHub Actions.

## Instalación

```bash
npm install
```

## Scripts disponibles

- `npm start` - Inicia el servidor Express en http://localhost:3000
- `npm test` - Ejecuta tests unitarios con cobertura
- `npm run lint` - Verifica código con ESLint
- `npm run security` - Ejecuta auditoría de seguridad

## Endpoints disponibles

- **GET /** - Página principal
- **GET /health** - Health check del servidor  
- **GET /info** - Información de la aplicación (versión, runtime, uptime)

## Estructura del proyecto

```
.
├── app/
│   ├── server.js       - Servidor Express
│   ├── app.js          - Lógica de conteo de palabras
│   └── utils.js        - Funciones utilitarias
├── tests/
│   └── test-app.test.js - Tests unitarios
├── package.json        - Dependencias
├── jest.config.js      - Configuración de Jest
└── .eslintrc.json      - Configuración de ESLint
```

## Uso

```bash
# Instalar dependencias
npm install

# Iniciar el servidor
npm start

# Luego acceder a http://localhost:3000
```

## Testing

```bash
# Ejecutar tests
npm test

# Con cobertura detallada
npm test -- --coverage
```

## Desarrollo

El proyecto está configurado con:
- **Express.js** - Framework web
- **Jest** - Framework de testing
- **ESLint** - Linter de código
- **GitHub Actions** - Pipeline CI/CD
