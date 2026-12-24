// =========================================================
// Tienda Austro · Datos de productos
// Diseño Web · Semana 8 · Sistemas de maquetación con Astro
// ---------------------------------------------------------
// Por ahora los productos viven en un arreglo de JavaScript.
// Más adelante vendrán de una base de datos o de una API.
// Precios en dólares, con IVA 15 % incluido.
// =========================================================

export const productos = [
  {
    id: 1,
    nombre: "Sombrero de paja toquilla",
    categoria: "Sombreros",
    precio: 45.0,
    imagen: "/img/sombrero.svg",
    descripcion: "Tejido a mano en Sígsig. Fresco, liviano y enrollable.",
    destacado: true,
  },
  {
    id: 2,
    nombre: "Jarrón de cerámica",
    categoria: "Cerámica",
    precio: 28.5,
    imagen: "/img/jarron.svg",
    descripcion: "Cerámica esmaltada con motivos cañaris, hecha en Cuenca.",
    destacado: true,
  },
  {
    id: 3,
    nombre: "Aretes de filigrana",
    categoria: "Joyería",
    precio: 35.0,
    imagen: "/img/aretes.svg",
    descripcion: "Plata 950 trabajada hilo por hilo en Chordeleg.",
    destacado: true,
  },
  {
    id: 4,
    nombre: "Macana de Gualaceo",
    categoria: "Textiles",
    precio: 60.0,
    imagen: "/img/poncho.svg",
    descripcion: "Chal tejido con la técnica ancestral del ikat.",
    destacado: false,
  },
  {
    id: 5,
    nombre: "Taza de barro",
    categoria: "Cerámica",
    precio: 8.75,
    imagen: "/img/taza.svg",
    descripcion: "Ideal para el café de la mañana o un agua de pítimas.",
    destacado: false,
  },
  {
    id: 6,
    nombre: "Bolso de paja",
    categoria: "Accesorios",
    precio: 22.0,
    imagen: "/img/bolso.svg",
    descripcion: "Bolso tejido, resistente y perfecto para el mercado.",
    destacado: true,
  },
  {
    id: 7,
    nombre: "Chanclas Havaianas Slim Lila Pastel",
    categoria: "Accesorios",
    precio: 10.0,
    imagen: "/img/havaianas.jpg",
    descripcion: "Chanclas Havaianas Slim Lila Pastel, cómodas y resistentes para el verano.",
    destacado: true,
  },
  {
    id: 8,
    nombre: "Estatua de cabra Huichol",
    categoria: "Accesorios",
    precio: 12.75,
    imagen: "/img/figura1.png",
    descripcion: "Estatua de cabra Huichol, hecha a mano con cuentas de colores y alambre.",
    destacado: false,
  },
  {
    id: 9,
    nombre: "Juego de Esferas Chaquira",
    categoria: "Accesorios",
    precio: 5.0,
    imagen: "/img/esferas.png",
    descripcion: "Juguete de esferas de chaquira, hecho a mano con cuentas de colores y alambre.",
    destacado: true,
  },
  {
    id: 10,
    nombre: "Cuenco de barro artesanal",
    categoria: "Cerámica",
    precio: 16.5,
    imagen: "/img/cuenco.jpe",
    descripcion: "Cuenco de barro para servir, elaborado y acabado a mano.",
    destacado: false,
  },
  {
    id: 11,
    nombre: "Bolso de paja con asa tejida",
    categoria: "Accesorios",
    precio: 26.0,
    imagen: "/img/bolso1.png",
    descripcion: "Bolso artesanal de paja con asa tejida, práctico para el día a día.",
    destacado: false,
  },
   {
    id: 12,
    nombre: "Aros",
    categoria: "Textiles",
    precio: 8.0,
    imagen: "/img/aros.jpg",
    descripcion: "Aros artesanales tejidos con lana de colores.",
    destacado: true,
  },
  {
    id: 13,
    nombre: "Collar",
    categoria: "Accesorios",
    precio: 10.0,
    imagen: "/img/collar.jpe",
    descripcion: "Collar artesanal tejido de paja asa.",
    destacado: true,
  },
];

// Convierte un texto en un "slug" para usarlo como id o ruta:
// "Cerámica" → "ceramica" · "Joyería" → "joyeria"
export function crearSlug(texto) {
  return texto
    .normalize("NFD") // separa la tilde de la letra: "é" → "e" + "´"
    .replace(/[\u0300-\u036f]/g, "") // borra las tildes
    .toLowerCase()
    .replaceAll(" ", "-");
}

// Lista de categorías SIN repetir, sacada de los productos.
// new Set() elimina los duplicados: si agregas un producto con una
// categoría nueva, aparece sola en la barra lateral.
export const categorias = [...new Set(productos.map((p) => p.categoria))];