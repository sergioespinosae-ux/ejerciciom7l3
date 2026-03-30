# 🚀 Framework Manager — Vue 3 + Vuex + Vue Router

Aplicación SPA desarrollada con **Vue 3** que implementa autenticación con Vuex, rutas protegidas con Navigation Guards y consumo de una API REST con Axios y json-server.

---

## 📋 Tabla de contenidos

- [Descripción](#descripción)
- [Tecnologías](#tecnologías)
- [Estructura del proyecto](#estructura-del-proyecto)
- [Instalación y uso](#instalación-y-uso)
- [Credenciales de acceso](#credenciales-de-acceso)
- [Scripts disponibles](#scripts-disponibles)
- [Arquitectura Vuex](#arquitectura-vuex)
- [Tests](#tests)

---

## Descripción

La aplicación permite a un usuario iniciar sesión y acceder a un dashboard protegido donde se muestra una lista de frameworks obtenida desde una API REST local.

**Flujo principal:**
1. El usuario accede a `/login` e introduce sus credenciales.
2. Vuex valida las credenciales (simulando un retardo de 1s).
3. Si son correctas, se redirige al `/dashboard`.
4. El dashboard carga los frameworks desde `json-server`.
5. El usuario puede cerrar sesión, lo que limpia el estado y redirige al login.

---

## Tecnologías

| Tecnología | Versión | Uso |
|---|---|---|
| Vue.js | 3.2 | Framework principal |
| Vuex | 4.0 | Gestión de estado global |
| Vue Router | 4.0 | Navegación y rutas protegidas |
| Axios | latest | Peticiones HTTP |
| json-server | latest | API REST simulada |
| Jest + Vue Test Utils | 27 / 2.0 | Tests unitarios |

---

## Estructura del proyecto

```
src/
├── api/
│   └── api.js               # Instancia de Axios (baseURL: localhost:3000)
├── components/
│   ├── AppLogin.vue          # Formulario de login
│   ├── UserDashboard.vue     # Dashboard con tabla de frameworks
│   └── HelloWorld.vue        # Página de bienvenida
├── router/
│   └── index.js              # Rutas + Navigation Guard global
├── store/
│   ├── index.js              # Store raíz con módulos
│   └── modules/
│       ├── auth.js           # Módulo: autenticación
│       └── frameworks.js     # Módulo: carga de frameworks
├── views/
│   └── HomeView.vue          # Vista Home (usa HelloWorld)
├── App.vue
└── main.js

db.json                       # Base de datos para json-server
```

---

## Instalación y uso

### 1. Instalar dependencias

```bash
npm install
```

### 2. Iniciar la API REST (json-server)

```bash
npm run api
```

> La API quedará disponible en `http://localhost:3000`  
> Endpoint disponible: `GET http://localhost:3000/frameworks`

### 3. Iniciar la aplicación Vue

En una **segunda terminal**:

```bash
npm run serve
```

> La app quedará disponible en `http://localhost:8080`

---

## Credenciales de acceso

| Campo | Valor |
|---|---|
| Usuario | `admin` |
| Contraseña | `123` |

---

## Scripts disponibles

| Script | Descripción |
|---|---|
| `npm run serve` | Servidor de desarrollo con hot-reload |
| `npm run api` | Inicia json-server en el puerto 3000 |
| `npm run build` | Compilación para producción |
| `npm run test:unit` | Ejecuta los tests unitarios con Jest |
| `npm run lint` | Analiza y corrige el código con ESLint |

---

## Arquitectura Vuex

El store está dividido en dos módulos con `namespaced: true`:

### Módulo `auth`
| Estado | Tipo | Descripción |
|---|---|---|
| `auth` | Boolean | Indica si el usuario está autenticado |
| `username` | String | Nombre del usuario logueado |
| `loading` | Boolean | Estado de carga durante el login |
| `error` | String\|null | Mensaje de error si el login falla |

**Acciones:** `auth/login`, `auth/doLogout`

### Módulo `frameworks`
| Estado | Tipo | Descripción |
|---|---|---|
| `items` | Array | Lista de frameworks cargados desde la API |
| `loading` | Boolean | Estado de carga |
| `error` | String\|null | Error si falla la petición |

**Acción:** `frameworks/cargar`

---

## Tests

```bash
npm run test:unit
```

Los tests se ubican en `tests/unit/` y usan **Jest** con **@vue/test-utils**.

Test incluido:
- ✅ `HelloWorld.vue` — verifica que renderiza la prop `msg` correctamente


https://github.com/sergioespinosae-ux/ejerciciom7l3