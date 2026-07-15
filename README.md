# Pokédex Field Guide

Aplicación móvil construida con React Native, Expo SDK 57 y TypeScript para consultar los primeros 20 Pokémon de [PokéAPI](https://pokeapi.co/), buscar especies y consultar su detalle.

## Requisitos

- Node.js `22.13` o superior, requerido por Expo SDK 57.
- npm.
- Expo Go compatible o un emulador/simulador Android o iOS.

## Instalación

```bash
npm install
```

## Ejecutar En Web

Inicia el servidor de desarrollo web con:

```bash
npm run web
```

Expo abrirá la aplicación en el navegador. Si no se abre automáticamente, visita la URL que muestra la terminal, normalmente `http://localhost:8081`.

También puedes iniciar Expo y seleccionar web manualmente con:

```bash
npx expo start
```

Después presiona `w` en la terminal.

Para generar una exportación estática de producción:

```bash
npx expo export --platform web
```

El resultado se genera en `dist/`, carpeta que no debe subirse al repositorio.

## Ejecutar En Dispositivo

Desde la terminal de Expo se puede abrir la aplicación en:

```bash
npm run android
npm run ios
```

## Validaciones Y Pruebas

```bash
npx tsc --noEmit
npm run lint
npm test
npm run test:coverage
npx expo export --platform web
```

## Pruebas

La suite está organizada por intención dentro de `testing/`:

```text
testing/
├── unit/          # Mappers, repositorio y fallback de cache
├── ui/            # Componentes visuales y eventos de usuario
└── integration/  # Composición de listado, búsqueda, navegación y detalle
```

Se utiliza `jest-expo` para el entorno Expo y `@testing-library/react-native` para consultar la UI como lo haría un usuario. Las pruebas de integración mockean únicamente las dependencias externas, como PokéAPI y Expo Router, para mantenerlas deterministas.

Comandos disponibles:

```bash
npm test                 # Ejecuta todas las pruebas una vez
npm run test:watch       # Modo watch durante desarrollo
npm run test:coverage    # Ejecuta pruebas y genera coverage/
```

`npm test` ejecuta las 12 pruebas una vez. `npm run test:watch` mantiene Jest observando cambios durante el desarrollo. `npm run test:coverage` genera el reporte HTML dentro de `coverage/`.

## Funcionalidad

- Listado inicial de los primeros 20 Pokémon.
- Imagen oficial, nombre y número de Pokédex.
- Búsqueda local por nombre.
- Pull to refresh.
- Navegación tipada hacia el detalle.
- Tipos, habilidades, estadísticas base, altura, peso y experiencia base.
- Estados visuales de carga, error y lista vacía.
- Fallback offline para el listado y los detalles consultados anteriormente.
- Layout responsive para teléfonos y pantallas más grandes.
- Etiquetas de accesibilidad en controles e imágenes relevantes.

## Arquitectura

La solución aplica una separación por capas inspirada en Clean Architecture:

```text
src/
├── app/                  # Rutas Expo Router y composición de pantallas
├── core/                 # Errores compartidos
├── data/
│   ├── api/              # Cliente HTTP y contratos de PokéAPI
│   ├── mappers/          # Conversión de DTOs a modelos de dominio
│   ├── repositories/     # Implementación del repositorio
│   └── storage/          # Abstracción de cache y adaptadores por plataforma
├── di/                   # Composición e inyección de dependencias
├── domain/
│   └── pokemon/          # Modelos, contrato de repositorio y casos de uso
└── presentation/
    ├── components/       # Componentes visuales reutilizables
    └── hooks/            # View models de las pantallas
```

La interfaz no conoce `fetch` ni los DTOs de la API. Los casos de uso dependen de `PokemonRepository`, mientras que la implementación concreta combina el cliente remoto con cache local y usa la cache cuando una petición de red falla.

## Architecture Proposal

La aplicación utiliza una arquitectura por capas inspirada en Clean Architecture. Las dependencias apuntan hacia el dominio, mientras que la capa de presentación permanece desacoplada de la implementación concreta de red y persistencia.

```mermaid
flowchart TB
    subgraph Presentation["Presentation Layer"]
        Screens["Expo Router Screens\nindex.tsx / pokemon/[id].tsx"]
        ViewModels["View models\nusePokemonList / usePokemonDetail"]
        Components["UI Components\nPokemonCard / StatusState"]
    end

    subgraph Domain["Domain Layer"]
        UseCases["Use Cases\nGetPokemonList\nGetPokemonDetail"]
        RepositoryContract["PokemonRepository\ninterface"]
        Models["Domain Models\nPokemonSummary / PokemonDetail"]
    end

    subgraph Data["Data Layer"]
        Repository["PokemonRepositoryImpl"]
        Mapper["Pokemon Mapper\nDTO -> Domain Model"]
        ApiClient["FetchPokeApiClient"]
        Cache["CacheStorage\nplatform adapters"]
    end

    subgraph External["External Sources"]
        PokeAPI["PokéAPI"]
        FileSystem["expo-file-system\niOS / Android"]
        LocalStorage["localStorage\nWeb"]
    end

    DI["Dependency Container\nsrc/di/container.ts"]

    Screens --> ViewModels
    ViewModels --> UseCases
    Components --> Screens
    UseCases --> RepositoryContract
    Repository -. implements .-> RepositoryContract
    Repository --> Mapper
    Repository --> ApiClient
    Repository --> Cache
    ApiClient --> PokeAPI
    Cache --> FileSystem
    Cache --> LocalStorage
    DI --> UseCases
    DI --> Repository
    DI --> ApiClient
    DI --> Cache
    Models -. used by .-> UseCases
    Mapper -. creates .-> Models
```

### Responsabilidades

- `Presentation`: renderiza pantallas, maneja interacción y estados de carga, error y datos.
- `Domain`: contiene modelos, contratos y casos de uso independientes de frameworks o servicios externos.
- `Data`: implementa el acceso a PokéAPI, transforma respuestas y administra el fallback offline.
- `External Sources`: representan la API remota y los adaptadores de persistencia por plataforma.
- `Dependency Container`: construye las implementaciones concretas y las inyecta en los casos de uso.

## Persistencia

Se utiliza `expo-file-system`, módulo oficial de Expo, para guardar un JSON en el directorio de documentos de iOS y Android. En web se utiliza `localStorage`, con el mismo contrato `CacheStorage`. Esta decisión evita una librería externa de estado o almacenamiento y permite una experiencia offline parcial con los datos consultados anteriormente.

## Librerías

- `expo` y `react-native`: runtime y componentes base.
- `expo-router`: navegación basada en archivos y rutas tipadas.
- `expo-file-system`: persistencia local multiplataforma en dispositivos nativos.
- `react-native-safe-area-context`: adaptación a safe areas de iOS y Android, ya incluida por Expo Router.
- `expo-status-bar`: control del estilo de la barra de estado.

No se utilizan librerías externas de UI, networking, manejo global de estado o iconos.

