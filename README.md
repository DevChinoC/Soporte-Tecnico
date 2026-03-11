# DevChino — Sitio Web de Soporte Técnico

> **"Tecnología sin Estrés"** — Sitio web profesional de soporte técnico.

---

## 📁 Estructura del Proyecto

```
devchino/
├── index.html              # Página principal
├── README.md               # Este archivo
│
├── assets/
│   └── logo.png            # Logo de DevChino
│
├── css/
│   ├── variables.css       # Variables CSS, reset y tipografía
│   ├── components.css      # Componentes reutilizables (botones, cards, grids)
│   └── sections.css        # Estilos por sección (navbar, hero, form, footer)
│
├── js/
│   └── main.js             # Toda la lógica JavaScript
│
└── pages/
    ├── contacto.html       # Página de contacto
    └── aviso.html          # Aviso de privacidad
```

---

## 🚀 Cómo usar

### Opción 1 — Abrir directamente
Solo abre `index.html` en tu navegador. No necesita servidor.

### Opción 2 — Servidor local (recomendado)
```bash
# Con Python
python3 -m http.server 3000

# Con Node.js / npx
npx serve .

# Con VS Code
# Instala la extensión "Live Server" y haz clic en "Go Live"
```

---

## ✏️ Personalización rápida

### Cambiar colores de marca
Edita `css/variables.css` — sección `:root`:
```css
--accent:   #00bfff;   /* Azul cyan principal */
--accent2:  #1a6bff;   /* Azul secundario */
```

### Cambiar textos / contenido
Edita directamente `index.html`. Las secciones están bien comentadas:
- `<!-- HERO -->` — Título y subtítulo principal
- `<!-- SERVICIOS -->` — Tarjetas de servicios
- `<!-- TICKET / CONTACTO -->` — Formulario y datos de contacto
- `<!-- FAQ -->` — Preguntas y respuestas

### Cambiar información de contacto
Busca en `index.html`:
- Teléfono: `+52 800 DEV-CHINO`
- Email: `hola@devchino.mx`
- Dirección: `Chilpancingo, Guerrero · México`

### Reemplazar logo
Sustituye el archivo `assets/logo.png` con tu nuevo logo.
El logo se usa en: navbar, hero (fondo decorativo) y footer.

---

## 🧩 Arquitectura CSS

| Archivo          | Responsabilidad |
|------------------|-----------------|
| `variables.css`  | Tokens de diseño, colores, tipografía, reset |
| `components.css` | UI genérica: botones, badges, cards, grids, animaciones |
| `sections.css`   | Estilos específicos por sección y responsive |

### Convenciones
- Variables CSS con `--` prefix
- Clases BEM-inspired: `.section-title`, `.form-field`, etc.
- Animaciones con `IntersectionObserver` + clases `.fade-up` / `.fade-in`
- Mobile-first responsive con breakpoints en 600px, 768px, 900px, 1024px

---

## ⚡ Funciones JavaScript (js/main.js)

| Función                | Descripción |
|------------------------|-------------|
| `initNavbar()`         | Scroll effect en navbar |
| `initMobileMenu()`     | Hamburger menu para móvil |
| `initFAQ()`            | Accordion de preguntas frecuentes |
| `initPriority()`       | Selector de prioridad del ticket |
| `initTicketForm()`     | Envío de formulario + modal con ID único |
| `initScrollAnimations()` | Fade-up con IntersectionObserver |
| `initCounters()`       | Contadores animados en la barra de estadísticas |
| `initSmoothScroll()`   | Scroll suave para anclas internas |

---

## 📄 Páginas

| Página                   | Descripción |
|--------------------------|-------------|
| `index.html`             | Inicio: Hero, Servicios, Ticket, FAQ |
| `pages/contacto.html`    | Información de contacto y ubicación |
| `pages/aviso.html`       | Aviso de privacidad (LFPDPPP) |

---

## 🎨 Diseño

- **Estilo:** Industrial / Futurista oscuro
- **Fuentes:** Barlow Condensed (títulos) · Barlow (cuerpo) · Share Tech Mono (mono)
- **Paleta:** Azul oscuro profundo + Cyan eléctrico como acento
- **Animaciones:** CSS transitions + IntersectionObserver + requestAnimationFrame

---

*DevChino © 2025 · Chilpancingo, Guerrero · México*
