# La Tri — Aplicación Móvil

Aplicación móvil desarrollada en **React Native con Expo** que presenta información de selecciones de fútbol, con autenticación de usuarios e interfaz de navegación por pestañas.

**Autor:** Marlon Tituaña
**Materia:** Dispositivos Móviles — Universidad Central del Ecuador

---

## Funcionalidades

- **Splash Screen animada** con animaciones (`Animated`), indicador de carga y paso automático a la siguiente pantalla.
- **Autenticación** con Supabase: inicio de sesión, registro de cuenta y cierre de sesión.
- **Barra de navegación inferior** con varias pestañas y navegación funcional mediante estado.
- **Pestaña Home:** información de la selección, datos destacados y lista de convocados agrupados por posición.
- **Filtros interactivos:** mostrar/ocultar convocados y filtrar solo delanteros.
- **Componentes reutilizables:** `PlayerCard` y `HighlightCard`, alimentados por props.
- **Pestaña Acerca de:** presentación del estudiante con imagen animada.

---

## Tecnologías

- React Native 0.85
- Expo SDK 56
- Supabase (autenticación)
- AsyncStorage (persistencia de sesión)

---

## Instalación

Clonar el repositorio e instalar dependencias:

```bash
git clone <url-del-repositorio>
cd la-tri-practica
npm install
```

Configurar las credenciales de Supabase en `src/lib/supabase.js`:

```js
const supabaseUrl = 'https://TU-PROYECTO.supabase.co';
const supabaseAnonKey = 'TU-ANON-KEY';
```

## Ejecución

```bash
npx expo start
```

Luego escanear el código QR con **Expo Go**, o presionar `w` para abrir la aplicación en el navegador.

---

## Estructura del proyecto

```
la-tri/
├── App.js                      Control de pantallas (splash, login, home)
├── index.js                    Punto de entrada
├── assets/                     Imágenes y recursos
└── src/
    ├── screens/
    │   ├── SplashScreen.js     Pantalla de bienvenida animada
    │   ├── LoginScreen.js      Autenticación con Supabase
    │   └── HomeScreen.js       Pantalla principal con pestañas
    ├── components/
    │   ├── PlayerCard.js       Tarjeta de jugador (reutilizable)
    │   └── HighlightCard.js    Tarjeta de dato destacado (reutilizable)
    ├── data/
    │   ├── players.js          Datos de los jugadores
    │   └── highlights.js       Datos destacados
    └── lib/
        └── supabase.js         Cliente de Supabase
```

---

## Arquitectura

El proyecto usa la **arquitectura basada en componentes** de React, con flujo de datos unidireccional: las pantallas (`screens`) manejan el estado y la lógica, los componentes (`components`) son presentacionales y reciben información por props, y los datos se mantienen separados en `data/`.
