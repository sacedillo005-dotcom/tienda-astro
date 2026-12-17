// =========================================================
// Tienda Austro · Estructura de navegación
// Diseño Web · Semana 10 · Navegación y estructura de contenido
// ---------------------------------------------------------
// El menú vive en UN solo lugar. El Header, el Footer y el mapa
// del sitio leen este arreglo: si agregas una página aquí,
// aparece en los tres sitios a la vez.
// =========================================================

export const menuPrincipal = [
  { texto: "Bienvenida", href: "/#inicio" },
  { texto: "Destacados", href: "/#destacados" },
  { texto: "Categorías", href: "/#categorias" },
  { texto: "Beneficios", href: "/#beneficios" },
  { texto: "Llamado", href: "/#llamado" },
  { texto: "Productos", href: "/productos" },
  { texto: "Nosotros", href: "/nosotros" },
  { texto: "Contacto", href: "/contacto" },
  { texto: "Mapa del sitio", href: "/mapa-del-sitio" },
];

// ¿Este enlace corresponde a la página actual?
// "/" solo es activo en el inicio; "/productos" también es activo
// dentro de /producto/... y /categoria/... (son "hijas" del catálogo).
export function esActivo(href, rutaActual) {
  if (href.startsWith("/#")) return href === "/#inicio" && rutaActual === "/";
  if (href === "/") return rutaActual === "/";
  if (href === "/productos") {
    return (
      rutaActual.startsWith("/productos") ||
      rutaActual.startsWith("/producto/") ||
      rutaActual.startsWith("/categoria/")
    );
  }
  return rutaActual.startsWith(href);
}