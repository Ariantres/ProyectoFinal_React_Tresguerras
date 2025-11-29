# TechStore - E-commerce

Proyecto final del curso de React de Coderhouse. Es un e-commerce de productos tecnológicos que permite navegar productos, agregarlos al carrito y realizar compras.

## ¿Qué incluye?

- Catálogo de productos con categorías (notebooks, smartphones y accesorios)
- Página de detalle para cada producto
- Carrito de compras
- Formulario de checkout
- Todo conectado a Firebase

## Tecnologías

- React 18
- React Router DOM v6
- Firebase/Firestore
- CSS

## Cómo instalar

Primero instalá las dependencias:
```bash
npm install
```

Después tenés que configurar Firebase. Andá a https://console.firebase.google.com/ y creá un proyecto nuevo. Habilitá Firestore Database.

Copiá el archivo `.env.example` y renombralo a `.env`. Después pegá tus credenciales de Firebase ahí.

Para cargar los productos de ejemplo, abrí `src/firebase/mockData.js` y descomentá la última línea (`uploadProducts()`). Ejecutá la app una vez con `npm start`, verificá que se hayan cargado los productos en Firebase y volvé a comentar esa línea.

## Cómo usar
```bash
npm start
```

La app va a abrir en http://localhost:3000

## Estructura

Los componentes están en `src/components/`. Cada componente tiene su carpeta con el archivo JS y CSS.

El Context del carrito está en `src/context/CartContext.js` y maneja todo el estado del carrito.

La configuración de Firebase está en `src/firebase/config.js`.

## Rutas

- `/` - Home con todos los productos
- `/category/notebooks` - Solo notebooks
- `/category/smartphones` - Solo smartphones  
- `/category/accesorios` - Solo accesorios
- `/item/:id` - Detalle de un producto
- `/cart` - Carrito
- `/checkout` - Finalizar compra

## Firebase

Usa dos colecciones:

**products**: tiene los productos (name, price, category, description, image, stock)

**orders**: guarda las órdenes cuando alguien compra (buyer, items, total, date)

## Deploy

Para hacer deploy en Vercel o Netlify, primero generá el build:
```bash
npm run build
```

Después subí la carpeta build o conectá el repo. Acordate de configurar las variables de entorno en el servicio que uses.

## Notas

- El archivo `.env` NO se sube a GitHub (ya está en el .gitignore)
- Si tenés problemas con la instalación probá con `npm install --legacy-peer-deps`
- Los productos de ejemplo usan imágenes de Unsplash