# Instrucciones para ejecutar el proyecto

## Paso 1: Instalar dependencias

Abrí la terminal en la carpeta del proyecto y ejecutá:
```bash
npm install
```

Esto puede tardar unos minutos.

## Paso 2: Crear proyecto en Firebase

1. Andá a https://console.firebase.google.com/
2. Hacé clic en "Agregar proyecto"
3. Poné un nombre (por ejemplo: "techstore-ecommerce")
4. Desactivá Google Analytics (no lo necesitamos)
5. Hacé clic en "Crear proyecto"

## Paso 3: Habilitar Firestore

1. En el menú de la izquierda, andá a "Compilación" → "Firestore Database"
2. Hacé clic en "Crear base de datos"
3. Elegí "Comenzar en modo de prueba"
4. Seleccioná una ubicación cercana (por ejemplo: southamerica-east1)
5. Hacé clic en "Habilitar"

## Paso 4: Obtener credenciales de Firebase

1. Hacé clic en el ícono de engranaje (arriba a la izquierda) → "Configuración del proyecto"
2. Bajá hasta "Tus apps"
3. Hacé clic en el ícono "</>" (Web)
4. Registrá la app con un nombre (ejemplo: "TechStore Web")
5. NO marques Firebase Hosting
6. Hacé clic en "Registrar app"
7. Vas a ver un código con las credenciales. Copialas.

## Paso 5: Configurar variables de entorno

1. En la carpeta del proyecto, copiá el archivo `.env.example`
2. Renombralo a `.env`
3. Abrilo y pegá tus credenciales de Firebase:
```
REACT_APP_FIREBASE_API_KEY=tu_api_key
REACT_APP_FIREBASE_AUTH_DOMAIN=tu_proyecto.firebaseapp.com
REACT_APP_FIREBASE_PROJECT_ID=tu_proyecto_id
REACT_APP_FIREBASE_STORAGE_BUCKET=tu_proyecto.appspot.com
REACT_APP_FIREBASE_MESSAGING_SENDER_ID=123456789
REACT_APP_FIREBASE_APP_ID=1:123456789:web:abc123
```

4. Guardá el archivo

## Paso 6: Cargar productos en Firebase

1. Abrí el archivo `src/firebase/mockData.js`
2. Andá a la última línea donde dice `// uploadProducts();`
3. Sacale las barras para que quede: `uploadProducts();`
4. Guardá el archivo
5. Ejecutá la app:
```bash
npm start
```

6. Esperá que cargue y abrí Firebase Console → Firestore
7. Verificá que aparezca una colección "products" con 10 productos
8. Volvé al archivo `mockData.js` y comentá de nuevo la línea: `// uploadProducts();`
9. Guardá

## Paso 7: Ejecutar el proyecto

Ya está todo listo. Ejecutá:
```bash
npm start
```

La aplicación se va a abrir en http://localhost:3000

## Verificá que funcione

- Deberías ver los productos en la página principal
- Podés hacer clic en las categorías del menú
- Podés ver el detalle de un producto
- Podés agregar productos al carrito
- El carrito muestra la cantidad de productos
- Podés ir al checkout y completar una compra
- Después de comprar, verificá en Firebase Console → Firestore que se creó una orden en la colección "orders"

## Problemas comunes

**Error: Cannot find module**
- Ejecutá: `npm install`

**No se ven los productos**
- Verificá que hayas cargado los productos en Firebase (Paso 6)
- Revisá el archivo `.env` que las credenciales estén bien

**Error de Firebase al iniciar**
- Revisá que el archivo `.env` tenga todas las variables
- Verificá que no haya espacios extra en las credenciales

**Error al instalar dependencias**
- Probá con: `npm install --legacy-peer-deps`

## Subir a GitHub

1. Inicializá Git:
```bash
git init
```

2. Agregá los archivos:
```bash
git add .
```

3. Hacé el commit:
```bash
git commit -m "Proyecto final e-commerce"
```

4. Creá un repositorio en GitHub con el nombre: ProyectoFinal+TuApellido

5. Conectá y subí:
```bash
git remote add origin https://github.com/TU-USUARIO/ProyectoFinal+TuApellido.git
git branch -M main
git push -u origin main
```

## Deploy (opcional)

Para hacer deploy en Vercel:

1. Andá a https://vercel.com
2. Iniciá sesión con GitHub
3. Importá tu repositorio
4. En "Environment Variables" agregá todas las variables de tu archivo `.env`
5. Hacé clic en "Deploy"

Listo! Tu proyecto está en producción.