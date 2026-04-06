# Testing Project — CyPS 2026

Proyecto universitario de pruebas unitarias y análisis estático de código.  
Componentes testeados: `PriceCard.tsx` y `FormatCurrency.ts`.

---

## Requisitos previos

| Herramienta | Versión mínima | Descarga |
|---|---|---|
| Node.js | 18.x o superior | https://nodejs.org |
| npm | 9.x o superior | incluido con Node.js |
| Docker Desktop | cualquier versión reciente | https://docker.com/products/docker-desktop |

---

## Instalación

```bash
# 1. Clonar o descargar el proyecto
cd testing-project

# 2. Instalar dependencias
npm install
```

---

## Correr los tests

```bash
# Correr todos los tests una vez
npm run test

# Correr en modo watch (re-corre al guardar cambios)
npm run test:watch

# Correr con reporte de cobertura
npm run test:coverage
```

El reporte de cobertura se genera en `coverage/index.html` — abrilo directamente en el browser para ver qué líneas están testeadas.

---

## Análisis con SonarQube (Ruta 3)

### Paso 1 — Levantar SonarQube con Docker

Asegurate de que **Docker Desktop esté abierto** antes de correr este comando:

```bash
docker run -d --name sonarqube -p 9000:9000 sonarqube:community
```

Esperá 2-3 minutos y abrí http://localhost:9000  
Usuario: `admin` — Contraseña: `admin` (te pedirá cambiarla la primera vez)

Si ya lo corriste antes y el contenedor existe:

```bash
docker start sonarqube
```

### Paso 2 — Generar el token en SonarQube

1. Entrá a http://localhost:9000
2. Click en tu avatar (arriba a la derecha) → **My Account** → **Security**
3. En **Generate Token**: escribí un nombre (ej. `scanner`), tipo **Global Analysis Token** → **Generate**
4. Copiá el token generado

### Paso 3 — Configurar el token

Abrí `sonar-project.properties` y pegá el token en la línea:

```properties
sonar.token=TU_TOKEN_AQUI
```

### Paso 4 — Generar el coverage y correr el scanner

```bash
# Primero generar el lcov.info que SonarQube lee
npm run test:coverage

# Luego correr el análisis
npx sonar-scanner
```

### Paso 5 — Ver el dashboard

Abrí http://localhost:9000/projects — el proyecto aparece con cobertura, bugs, code smells y duplicaciones.

---

## Estructura del proyecto

```
testing-project/
├── app/                    # App de Next.js
├── components/
│   └── PriceCard.tsx       # Componente testeado
├── utils/
│   └── FormatCurrency.ts   # Funciones utilitarias testeadas
├── tests/
│   ├── PriceCard.test.tsx  # Tests del componente
│   └── Formatcurrency.test.ts  # Tests de las utilidades
├── coverage/               # Reporte de cobertura (generado)
├── jest.config.js          # Configuración de Jest
├── jest.setup.ts           # Setup de jest-dom
└── sonar-project.properties # Configuración de SonarQube
```