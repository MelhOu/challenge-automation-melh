# Playwright-API-WEB-Test

Proyecto de pruebas automatizadas con **Playwright + TypeScript** que cubre:
- API REST: PokeAPI (GET) y JSONPlaceholder (POST)
- Web: Wikipedia (navegación, validaciones y descarga de imágenes)

---

## Requisitos previos

### 1. Node.js
Descarga e instala Node.js **v18 o superior** desde https://nodejs.org

Verifica la instalación:
```bash
node --version
npm --version
```

### 2. Clonar o descargar el proyecto
```bash
git clone <url-del-repositorio>
cd Playwright-API-WEB-Test
```

### 3. Instalar dependencias
```bash
npm install
```

### 4. Instalar navegadores de Playwright
```bash
npx playwright install chromium
```

---

## Configuración de ambientes

El proyecto soporta dos ambientes: **QA** y **CERT**.  
Cada uno tiene su propia clave secreta en archivos `.env`:

| Archivo | Ambiente |
|---|---|
| `.env.qa` | QA (por defecto) |
| `.env.cert` | CERT |

Estos archivos **no se incluyen en el repositorio** por seguridad. Créalos manualmente en la raíz del proyecto:

**.env.qa**
```
SECRET_KEY=<clave-secreta-qa>
```

**.env.cert**
```
SECRET_KEY=<clave-secreta-cert>
```

---

## Estructura del proyecto

```
├── data/
│   └── Datos-pruebas.xlsx       # Datos de prueba (ID y nombre de Pokémon)
├── fixtures/
│   └── secretFixture.ts         # Fixture: log del secret encriptado antes de cada test
├── helpers/
│   ├── encryption.ts            # Encriptación SHA-256
│   └── excelReader.ts           # Lectura del archivo Excel
├── images/                      # Imágenes descargadas por los tests web
├── tests/
│   ├── pokemon.test.ts          # Tests API: GET /pokemon/{id|name}
│   ├── posts.test.ts            # Tests API: POST /posts
│   └── web/
│       └── pokemon.web.test.ts  # Tests Web: Wikipedia por nombre de Pokémon
├── .env.qa                      # Variables de ambiente QA (no incluido en repo)
├── .env.cert                    # Variables de ambiente CERT (no incluido en repo)
├── global-setup.ts              # Setup global: carga del ambiente
└── playwright.config.ts         # Configuración de Playwright
```

---

## Ejecución de tests

### Todos los tests (API + Web)

**Windows CMD:**
```cmd
set ENVIRONMENT=qa && npx playwright test
```

**Windows PowerShell:**
```powershell
$env:ENVIRONMENT="qa"; npx playwright test
```

**macOS / Linux:**
```bash
ENVIRONMENT=qa npx playwright test
```

### Solo tests API
```cmd
set ENVIRONMENT=qa && npx playwright test --project=api
```

### Solo tests Web
```cmd
set ENVIRONMENT=qa && npx playwright test --project=web
```

### Ambiente CERT
```cmd
set ENVIRONMENT=cert && npx playwright test
```

---

## Reporte de resultados

### Ver el reporte HTML (después de ejecutar los tests)
```bash
npx playwright show-report
```

El reporte se genera automáticamente en la carpeta `playwright-report/` al finalizar cada ejecución.  
Incluye: resultado de cada test, logs de consola, capturas de pantalla y videos en caso de fallo.

### Artefactos generados en caso de fallo (tests web)
| Artefacto | Ubicación |
|---|---|
| Capturas de pantalla | `test-results/` |
| Videos | `test-results/` |
| Traces (trazas) | `test-results/` |

Para analizar una traza:
```bash
npx playwright show-trace test-results/<nombre-del-test>/trace.zip
```

---

## Tests incluidos

### API — PokeAPI
Lee `Datos-pruebas.xlsx` y genera un test por cada fila, tanto por ID como por nombre:
- Valida status `200`
- Valida tiempo de respuesta `< 10s`
- Valida propiedades: `id`, `name`, `abilities`, `types`, `stats`, `base_experience`, `height`, `weight`

### API — JSONPlaceholder
- `POST /posts`: valida status `201`, tiempo `< 10s` y que el body retorne los datos enviados

### Web — Wikipedia
Lee `Datos-pruebas.xlsx` y genera un test por cada nombre de Pokémon:
- Navega a `https://en.wikipedia.org/wiki/{nombre}`
- Valida el título de la página
- Loguea el artista del artwork
- Descarga la imagen del infobox y la guarda en `images/`
- Valida que el archivo descargado tenga el tamaño correcto y sea `< 500,000 bytes`

---

## Logs generados en cada test
- `Encrypted secret: <hash-sha256>` — antes de cada test
- `Artist for <Pokémon>: <descripción>` — en tests web
- `Test finished at: <ISO timestamp>` — al finalizar cada test
