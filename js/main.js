/* Llantera Vázquez — interacciones mínimas (sin dependencias) */

/* ==========================================================================
   HORARIO — TODO: COMPLETAR CON EL HORARIO REAL DEL NEGOCIO.
   Solo se sabe con certeza que CIERRA A LAS 6:00 PM.
   Reemplaza cada null con el texto real, ej. "9:00 AM – 6:00 PM"
   o "Cerrado" para días que no abren. NO inventes horarios.
   ========================================================================== */
const HORARIO = {
  "Lunes": null,      // TODO
  "Martes": null,     // TODO
  "Miércoles": null,  // TODO
  "Jueves": null,     // TODO
  "Viernes": null,    // TODO
  "Sábado": null,     // TODO
  "Domingo": null,    // TODO
};

// Renderiza el horario; los días sin dato muestran "Consultar por teléfono"
const lista = document.getElementById("horario-lista");
if (lista) {
  for (const [dia, horas] of Object.entries(HORARIO)) {
    const li = document.createElement("li");
    const spanDia = document.createElement("span");
    spanDia.textContent = dia;
    const spanHoras = document.createElement("span");
    if (horas) {
      spanHoras.textContent = horas;
    } else {
      spanHoras.textContent = "Consultar por teléfono";
      spanHoras.className = "pending";
    }
    li.append(spanDia, spanHoras);
    lista.appendChild(li);
  }
}

/* ============ Menú móvil ============ */
const toggle = document.querySelector(".nav-toggle");
const menu = document.getElementById("nav-menu");
if (toggle && menu) {
  toggle.addEventListener("click", () => {
    const open = menu.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Cerrar menú" : "Abrir menú");
  });
  // Cierra el menú al elegir una sección
  menu.querySelectorAll("a").forEach((a) =>
    a.addEventListener("click", () => {
      menu.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
    })
  );
}

/* ============ Animación de entrada al hacer scroll ============ */
const observer = new IntersectionObserver(
  (entries) => {
    for (const e of entries) {
      if (e.isIntersecting) {
        e.target.classList.add("in");
        observer.unobserve(e.target);
      }
    }
  },
  { threshold: 0.12 }
);
document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));

/* ============ Año dinámico del footer ============ */
const anio = document.getElementById("anio");
if (anio) anio.textContent = String(new Date().getFullYear());
