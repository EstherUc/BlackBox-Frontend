# BLACKBOX — Frontend

**Sistema de investigaciones clasificadas**

> Nada desaparece del todo. Toda verdad deja un rastro.

BLACKBOX es un videojuego web de investigación y resolución de enigmas. El jugador debe examinar expedientes, analizar evidencias, descifrar códigos y resolver acertijos para descubrir la verdad detrás de distintas investigaciones.

Este repositorio contiene el frontend, desarrollado como proyecto individual de React y conectado a la API REST de BLACKBOX, desarrollada previamente con Node.js, Express, TypeScript y MongoDB.

## Funcionalidades

- Catálogo de investigaciones y ficha individual de cada caso.
- Registro, inicio y cierre de sesión mediante JWT en cookies HttpOnly.
- Contexto global de usuario y protección de las rutas del juego.
- Estados de las investigaciones: disponible, bloqueada, en curso y completada.
- Inicio, recuperación y repetición de partidas.
- Resolución de enigmas con evidencias, control de vidas, progreso y explicaciones.
- Resultado final de la investigación y puntuación.
- Tablero de notas con creación, edición y eliminación de anotaciones, guardadas mediante localStorage por usuario y caso.
- Gestión de errores y estados de carga.
- Diseño responsive con navegación adaptada a dispositivos móviles.

## Reglas del juego

- El juego está organizado en seis casos, cada uno con tres expedientes de tres enigmas.
- Cada partida comienza con seis vidas. Una respuesta incorrecta resta una vida y una correcta permite avanzar al siguiente enigma.
- La investigación termina al resolver los nueve enigmas o al agotar las vidas.
- Completar un caso desbloquea el siguiente.
- Solo completar un caso en el primer intento otorga puntos, equivalentes a las vidas restantes. Los reintentos no puntúan.
- El progreso de las partidas se guarda en MongoDB a través de la API. Las notas se guardan en el navegador.

## Tecnologías

| Tecnología | Uso |
| --- | --- |
| React 19 | Componentes funcionales, estado y efectos |
| TypeScript | Tipado de datos, servicios y componentes |
| Vite 8 | Entorno de desarrollo y compilación |
| React Router 8 | Navegación, rutas dinámicas, loaders y rutas protegidas |
| CSS Modules | Estilos encapsulados, metodología BEM y diseño mobile first |
| Lucide React | Iconografía |
| Fetch API | Comunicación con el backend |
| localStorage | Persistencia de las notas mediante el hook `useLocalStorage` |
| Oxlint | Análisis estático del código |

## Instalación y ejecución

### Requisitos

- Node.js 22.22.0 o superior y npm.
- API de BLACKBOX en funcionamiento. Para ejecutarla localmente mediante Docker, consultar el README del [repositorio del backend de BLACKBOX](https://github.com/EstherUc/BlackBox.git).

### Configuración del frontend

1. Clonar el repositorio y acceder a su carpeta.
2. Instalar las dependencias:

   ```bash
   npm ci
   ```

3. Crear un archivo `.env` en la raíz del proyecto tomando como referencia `.env.example`:

   ```env
   VITE_API_URL=http://localhost:3000/api
   ```

   El archivo `.env` está excluido de Git.

4. Con el backend en funcionamiento, iniciar el frontend:

   ```bash
   npm run dev
   ```

5. Acceder a [http://localhost:5173](http://localhost:5173).

El backend debe permitir el origen del frontend mediante CORS y el envío de credenciales para que funcione la autenticación por cookies.

### Otros comandos

| Comando | Descripción |
| --- | --- |
| `npm run build` | Comprobar TypeScript y generar la versión de producción |
| `npm run preview` | Previsualizar la compilación localmente |
| `npm run lint` | Analizar el código con Oxlint |

## Estructura del proyecto

```text
public/
└── images/       # Portadas y evidencias de las investigaciones
src/
├── assets/       # Recursos gráficos de la interfaz
├── components/   # Componentes reutilizables
├── context/      # Contexto y proveedor de usuario
├── hook/         # Hook personalizado useLocalStorage
├── layouts/      # Estructura general de la aplicación
├── models/       # Tipos e interfaces de TypeScript
├── pages/        # Páginas de la aplicación
├── router/       # Configuración de rutas
├── services/     # Comunicación con la API y validaciones
├── styles/       # Variables y estilos globales
├── utils/        # Funciones auxiliares
├── App.tsx
└── main.tsx
```

La pantalla de juego centraliza la lógica de la partida en `Game` y distribuye la interfaz entre `GameSidebar`, `FileCard`, `EnigmaCard`, `GameResult` y `NotesBoard`. El componente `StickyNote` representa cada anotación del tablero.

## Autoría y licencia

Desarrollado por **EstherUc** como proyecto individual de React.

Licencia [MIT](LICENSE).
