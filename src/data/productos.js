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
    precio: 45.0 / 1.15,
    imagen: "/img/sombrero.svg",
    descripcion: "Tejido a mano en Sígsig. Fresco, liviano y enrollable.",
    destacado: true,
  },
  {
    id: 2,
    nombre: "Jarrón de cerámica",
    categoria: "Cerámica",
    precio: 28.5 / 1.15,
    imagen: "/img/jarron.svg",
    descripcion: "Cerámica esmaltada con motivos cañaris, hecha en Cuenca.",
    destacado: true,
  },
  {
    id: 3,
    nombre: "Aretes de filigrana",
    categoria: "Joyería",
    precio: 35.0 / 1.15,
    imagen: "/img/aretes.svg",
    descripcion: "Plata 950 trabajada hilo por hilo en Chordeleg.",
    destacado: true,
  },
  {
    id: 4,
    nombre: "Macana de Gualaceo",
    categoria: "Textiles",
    precio: 60.0 / 1.15,
    imagen: "/img/poncho.svg",
    descripcion: "Chal tejido con la técnica ancestral del ikat.",
    destacado: false,
  },
  {
    id: 5,
    nombre: "Taza de barro",
    categoria: "Cerámica",
    precio: 8.75 / 1.15,
    imagen: "/img/taza.svg",
    descripcion: "Ideal para el café de la mañana o un agua de pítimas.",
    destacado: false,
  },
  {
    id: 6,
    nombre: "Bolso de paja",
    categoria: "Accesorios",
    precio: 22.0 / 1.15,
    imagen: "/img/bolso.svg",
    descripcion: "Bolso tejido, resistente y perfecto para el mercado.",
    destacado: true,
  },
  {
    id: 7,
    nombre: "Chanclas Havaianas Slim Lila Pastel",
    categoria: "Calzado",
    precio: 10.0 / 1.15,
    imagen: "/img/havaianas.jpg",
    descripcion: "Chanclas Havaianas Slim Lila Pastel, cómodas y resistentes para el verano.",
    destacado: true,
  },
  {
    id: 8,
    nombre: "Estatua de cabra Huichol",
    categoria: "Figura",
    precio: 12.75 / 1.15,
    imagen: "/img/figura1.png",
    descripcion: "Estatua de cabra Huichol, hecha a mano con cuentas de colores y alambre.",
    destacado: false,
  },
  {
    id: 9,
    nombre: "Juego de Esferas Chaquira",
    categoria: "Juguetes",
    precio: 5.0/ 1.15,
    imagen: "/img/esferas.png",
    descripcion: "Juguete de esferas de chaquira, hecho a mano con cuentas de colores y alambre.",
    destacado: true,
  },
];