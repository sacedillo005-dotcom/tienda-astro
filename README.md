# Astro Starter Kit: Basics

```sh
npm create astro@latest -- --template basics
```

> 🧑‍🚀 **Seasoned astronaut?** Delete this file. Have fun!

## 🚀 Project Structure

Inside of your Astro project, you'll see the following folders and files:

```text
/
├── public/
│   └── favicon.svg
├── src
│   ├── assets
│   │   └── astro.svg
│   ├── components
│   │   └── Welcome.astro
│   ├── layouts
│   │   └── Layout.astro
│   └── pages
│       └── index.astro
└── package.json
```

To learn more about the folder structure of an Astro project, refer to [our guide on project structure](https://docs.astro.build/en/basics/project-structure/).

## 🧞 Commands

All commands are run from the root of the project, from a terminal:

| Command                   | Action                                           |
| :------------------------ | :----------------------------------------------- |
| `npm install`             | Installs dependencies                            |
| `npm run dev`             | Starts local dev server at `localhost:4321`      |
| `npm run build`           | Build your production site to `./dist/`          |
| `npm run preview`         | Preview your build locally, before deploying     |
| `npm run astro ...`       | Run CLI commands like `astro add`, `astro check` |
| `npm run astro -- --help` | Get help using the Astro CLI                     |

## 👀 Want to learn more?

Feel free to check [our documentation](https://docs.astro.build) or jump into our [Discord server](https://astro.build/chat).
"# tienda-astro" 

# Tienda Austro

Tienda en línea de artesanías y productos elaborados por comunidades del Austro ecuatoriano. Proyecto académico desarrollado con Astro.

## Estudiante

- Andrés Cedillo Martínez

## Catálogo

![Captura del catálogo de Tienda Austro](./screencapture-localhost-4321-productos-2026-12-06-21_55_52.png)

## Enlaces

- [Repositorio en GitHub](https://github.com/sacedillo005-dotcom/tienda-astro)
- [Tienda publicada en Vercel](https://tienda-astro-zeta.vercel.app/)

## Uso de IA

Registro resumido de las consultas y resultados de la conversación:

1. **Ampliar la tienda (Parte B).** Se pidió agregar tres productos, crear la página Nosotros con el Layout, enlazarla desde el Header, crear un componente con props y comprobar el build y el preview. Se revisó la estructura del proyecto y la documentación de Astro sobre rutas y componentes. Se implementaron la página `/nosotros`, el enlace de navegación y el componente `Beneficio.astro`, utilizado tres veces. `npm run build` terminó correctamente.
2. **Aclarar los productos existentes.** La primera lectura interpretó que faltaban otros tres productos y se añadieron temporalmente los IDs 10–12. Luego se aclaró que el paso de productos ya estaba hecho: las Havaianas de mujer, la estatua y el juguete de esferas. Al revisar de nuevo `productos.js`, figuraban como los productos 7, 8 y 9; por tanto, el paso 1 ya estaba completo y el foco quedó en los pasos 2 y 3.
3. **Publicar y documentar (Parte C).** Se compartieron los requisitos de GitHub, Vercel y README. La revisión encontró el remoto `origin` configurado para `sacedillo005-dotcom/tienda-astro`, la rama `main`, las exclusiones de `node_modules/` y `dist/` en `.gitignore`, y los enlaces de GitHub y Vercel. También se localizó la captura del catálogo en la raíz y se enlazó desde el README.
4. **Registrar el uso de IA.** Se pidió resumir las consultas, objetivos, palabras clave y cómo cada paso llevó al siguiente, sin inventar interacciones. Este apartado responde a esa solicitud usando el historial de la conversación.

**Pendientes y límites:** la compilación pasó, pero no se completó `npm run preview` porque se denegó el permiso para iniciar el servidor. Tampoco se hizo `git push` ni se ejecutó un despliegue; esos pasos quedan por realizar en las cuentas correspondientes.
