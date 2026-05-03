# Uso de Inteligencia Artificial – Actividad Autónoma N°6

Este documento registra las consultas realizadas a la IA (Claude) y sus respuestas durante el desarrollo de la actividad.

---

## Consulta 1

**Prompt del usuario:**

> Actividad Autónoma N°6: Construcción de Página Web con Bootstrap
> Ponderación: 0,3 décimas
> Modalidad: Individual
> Tipo: Desarrollo práctico autónomo
>
> 1. Objetivo de Aprendizaje
> Aplicar los fundamentos de maquetación responsiva utilizando Bootstrap, mediante la construcción de una página web estructurada con componentes básicos de navegación, distribución en columnas y organización de contenido.
>
> 2. Descripción de la Actividad
> El estudiante deberá desarrollar una página web sencilla que replique la estructura presentada en el wireframe adjunto. Se espera el uso adecuado del framework Bootstrap, ya sea mediante CDN o instalación local.
>
> 3. Requisitos Técnicos (Según Wireframe)
> 3.1. Navbar (Barra de Navegación): logo, cuatro enlaces, campo de búsqueda, uso del componente navbar de Bootstrap, diseño responsivo.
> 3.2. Estructura Principal: sistema de grillas con columna izquierda (col-md-8) con título, 3 párrafos, imagen o contenido multimedia y lista de elementos; columna derecha (col-md-4) con 2 widgets, categorías, llamada a la acción y entradas recientes.
> 3.3. Pie de Página con información básica.
>
> 4. Requisitos de Implementación: uso obligatorio de Bootstrap v5, contenedores, sistema de grillas, clases utilitarias, código estructurado, etiquetas semánticas HTML5.
>
> Analiza todos estos requerimientos y genérame un código con todos los archivos que solicita la actividad, no omitas ningún archivo o apartado importante, dame una breve explicación de cada archivo y qué hace cada cosa.

**Respuesta de la IA:**

Se generaron 4 archivos completos para el proyecto:

- **`index.html`**: Archivo principal con estructura semántica HTML5. Incluye `<nav>` con navbar Bootstrap (logo, 4 enlaces, buscador), `<main>` con sistema de grillas `col-md-8` / `col-md-4` (sección principal + sidebar), y `<footer>` con 3 columnas. Carga Bootstrap 5.3, Bootstrap Icons y Google Fonts vía CDN.

- **`css/styles.css`**: Hoja de estilos personalizada que complementa Bootstrap. Define variables CSS para paleta de colores y tipografía, usa las fuentes Playfair Display y Source Sans 3, y estiliza componentes como `.content-card`, `.widget`, `.cta-block`, `.custom-list`, entre otros. Incluye media queries para ajustes en móvil.

- **`js/main.js`**: Script JavaScript vanilla con 5 funciones: scroll suave al logo, activación dinámica de links del navbar, validación del buscador con resaltado visual, animación fade-in con `IntersectionObserver` al hacer scroll, y año dinámico en el footer.

- **`README.md`**: Documentación del proyecto con estructura de carpetas, descripción de archivos, tabla de tecnologías e instrucciones para ejecutar.

---

## Consulta 2

**Prompt del usuario:**

> En base a las instrucciones anteriores, edita estos archivos para generar la página web con todos los requerimientos que mencionan.
> La página web debe ser sobre Valorant, donde en el párrafo 1 mencione qué es el juego Valorant, en el párrafo 2 una breve historia del Valorant y en el párrafo 3 su monetización a través de skins y pases de batalla en el juego.
> En el widget 1, describe brevemente qué son los agentes del Valorant, en el widget 2 describe la empresa que creó el juego (Riot Games).
> En el resto de cosas tienes libertad de añadir lo que quieras relacionado al juego Valorant.
> La edición de los archivos que subí debe mantenerse sin comentarios, simplemente el código limpio.

**Respuesta de la IA:**

Se editaron los 4 archivos existentes con contenido temático de VALORANT:

**`index.html`** – Cambios realizados:
- Título → `VALORANT – Actividad N°6`
- Logo y brand → letra `V` con nombre `VALORANT`
- Links del navbar → Inicio, Agentes, Mapas, Esports
- Hero strip → tagline del juego
- Título principal → `VALORANT: El FPS Táctico de Riot Games`
- Párrafo 1 → Qué es VALORANT: FPS táctico gratuito de Riot Games, lanzado en 2020, con equipos de 5 jugadores, Spike y Agentes con habilidades únicas
- Párrafo 2 → Historia: desarrollo desde 2014 como "Project A", beta en abril 2020, lanzamiento oficial en junio 2020, expansión con modos y el circuito VCT
- Párrafo 3 → Monetización: skins con Valorant Points (VP), colecciones como Elderflame o Prime, y Battle Pass bimestral con cosméticos desbloqueables por misiones
- Lista → Los 4 roles de agentes: Duelista, Iniciador, Controlador y Centinela, con ejemplos reales
- Widget 1 → Descripción de los Agentes: personajes con 4 habilidades divididos en 4 roles
- Widget 2 → Riot Games: empresa fundada en 2006 en Los Ángeles, creadora de LoL y VALORANT, propiedad de Tencent desde 2015
- Categorías → Agentes (25), Mapas (11), Armas (18), Esports (9)
- CTA → "¡Comienza a jugar gratis!" con enlace a playvalorant.com
- Entradas recientes → Noticias ficticias temáticas de VALORANT
- Footer → Branding y copyright de VALORANT / Riot Games

**`css/styles.css`** – Cambios realizados:
- Paleta de colores actualizada a la identidad visual de VALORANT: negro `#0f0f14` y rojo `#ff4655` en lugar de azul marino y ámbar

**`README.md`** – Actualizado para reflejar el tema VALORANT.
