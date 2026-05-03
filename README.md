# VALORANT Fan Page – Actividad Autónoma N°6

## Estructura del Proyecto

```
actividad-n6/
├── index.html
├── css/
│   └── styles.css
├── js/
│   └── main.js
└── README.md
```

---

## Descripción de Archivos

### `index.html`
Archivo principal de la página temática sobre VALORANT. Contiene estructura semántica HTML5:
- `<nav>` – Navbar con logo, enlaces (Inicio, Agentes, Mapas, Esports) y buscador.
- `<main>` con grilla `col-md-8` / `col-md-4`:
  - Columna izquierda: título, párrafos sobre qué es VALORANT, su historia y monetización, bloque multimedia y lista de roles de agentes.
  - Columna derecha: widget de Agentes, widget de Riot Games, categorías, CTA y entradas recientes.
- `<footer>` – Pie con branding VALORANT, copyright y autor.

### `css/styles.css`
Estilos personalizados que complementan Bootstrap 5:
- Paleta temática de VALORANT: negro oscuro `#0f0f14` + rojo `#ff4655` + blanco.
- Tipografía: Playfair Display (títulos) + Source Sans 3 (cuerpo).
- Componentes: `.content-card`, `.widget`, `.cta-block`, `.custom-list`, `.category-link`, etc.
- Media queries para responsividad en móvil.

### `js/main.js`
JavaScript vanilla sin dependencias:
1. Scroll suave al hacer clic en el logo.
2. Activación dinámica del link de navegación.
3. Validación del campo de búsqueda con resaltado visual.
4. Animación fade-in con IntersectionObserver al hacer scroll.
5. Año dinámico en el footer.

---

## Tecnologías

| Tecnología | Versión | Propósito |
|---|---|---|
| HTML5 | – | Estructura semántica |
| Bootstrap | 5.3.3 (CDN) | Grid, navbar, utilidades |
| Bootstrap Icons | 1.11.3 (CDN) | Iconografía |
| CSS3 personalizado | – | Tema VALORANT |
| JavaScript ES6+ | – | Interactividad |
| Google Fonts | – | Playfair Display, Source Sans 3 |

---

## Cómo Ejecutar

1. Descargar o clonar el repositorio.
2. Abrir `index.html` en cualquier navegador moderno.
3. No requiere servidor local ni dependencias npm.

---

## Notas de Diseño

- Paleta basada en la identidad visual de VALORANT: negro `#0f0f14` + rojo `#ff4655`.
- Layout totalmente responsivo: sidebar se apila en móvil.
- Animaciones de entrada con IntersectionObserver (sin jQuery).

---

*Actividad N°6 · Bootstrap 5 · Desarrollo Web*
