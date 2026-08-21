# Sitio web — Llantera "Vázquez"

Landing page de una sola página para Llantera "Vázquez" (San Mateo Atenco, Méx.).
HTML/CSS/JS puro, sin dependencias ni build: se puede subir tal cual a cualquier
hosting estático (Netlify, Vercel, GitHub Pages, cPanel…).

## Previsualizar localmente

Opción 1 — abrir directo: doble clic en `index.html` (todo funciona, incluido el mapa).

Opción 2 — servidor local (recomendado):

```bash
npx serve .
```

y abre la URL que indique (normalmente http://localhost:3000).

## Estructura

```
index.html          → todo el contenido (una sola página con anclas)
css/styles.css      → estilos (mobile-first, paleta grafito + rojo-naranja)
js/main.js          → menú móvil, horario, animaciones (sin librerías)
assets/img/galeria/ → aquí van las fotos reales (vacío por ahora)
```

## ⚠️ Datos que faltan por completar (busca `TODO:` en el código)

| Dato | Dónde |
|---|---|
| **Horario completo** (solo se sabe que cierra 6:00 PM) | `js/main.js` → variable `HORARIO` (y el schema en `index.html`) |
| **Fotos reales** (50+ en el perfil de Google) | `assets/img/galeria/` + instrucciones en la sección Galería de `index.html` |
| **URL del perfil de Google Maps** (botón "Ver todas las reseñas") | `index.html`, sección Reseñas (`href="#"`) |
| **Redes sociales** (o eliminarlas si no existen) | `index.html`, footer |
| **Alineación y balanceo** — ¿lo ofrecen? | `index.html`, tarjeta de servicio marcada |
| **Desglose real de estrellas** (las barras actuales son aproximadas) | `index.html`, sección Reseñas |
| **Dominio real** (canonical y og:image) | `index.html`, `<head>` |

## Por qué una sola página y HTML puro

- Un negocio local con 5 secciones no necesita rutas: una landing con anclas
  carga más rápido, es más fácil de mantener y mejor para conversión móvil.
- Sin framework = sin build, hosting gratis, Lighthouse ~100 y cualquier
  persona puede editar el texto directamente en `index.html`.
