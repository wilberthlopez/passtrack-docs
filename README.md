# PassTrack Docs

Sitio de documentación de PassTrack (manuales por rol: administradores, usuarios,
usuarios secundarios, guardias e invitados). Construido con Vite + React + React
Router a partir de los mockups en `activamente-manuals-design/manuales`.

## Desarrollo

```bash
npm install
npm run dev
```

```bash
npm run build   # build de producción en dist/
npm run preview # sirve el build de producción localmente
npm run lint    # oxlint
```

## Arquitectura

```
src/
  main.jsx              punto de entrada, monta <App/>
  App.jsx                rutas (react-router)
  styles/
    tokens.css           variables de diseño (colores, tipografía, layout)
    global.css            reset + estilos base
    content.css           tipografía y utilidades para el contenido de los manuales
  data/
    manuals.js             fuente única de verdad de navegación: sidebar, TOC y tarjetas del home
    searchIndex.js          índice usado por el buscador del header (Ctrl+K)
  hooks/
    useSearch.js            estado y filtrado del buscador
    useScrollToHash.js       scroll a anclas al navegar
  components/
    layout/                 header, footer, sidebar de manuales, tabla de contenido, layout de 3 columnas
    ui/                      piezas reutilizables del contenido: Callout, Badge, Screenshot, InfoCard, etc.
  pages/
    HomePage.jsx             portada con tarjetas por rol (data-driven desde manuals.js)
    AdminsManualPage.jsx      manuales, uno por rol
    UsuariosManualPage.jsx
    UsuarioSecundarioManualPage.jsx
    GuardiaManualPage.jsx
    InvitadosManualPage.jsx
  assets/img/                capturas de pantalla (.webp)
```

Cada página de manual usa `<DocsLayout currentSlug="...">` (sidebar + contenido + TOC)
y compone el contenido con los componentes de `components/ui`. Agregar o reordenar
secciones de un manual implica editar tanto la página como sus entradas en
`data/manuals.js` (usado por el sidebar y el TOC).
