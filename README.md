# Sabor Express (Expo / React Native + Firebase)

App de delivery de comida: Splash de 5 s, NavDrawer (Inicio, Nosotros, Productos, Contactos, Login),
Firebase Authentication, Firestore y CRUD de productos.

## 1. Instalar y configurar
```bash
npm install
cp .env.example .env      # pega tus datos de Firebase dentro de .env
npx expo start -c         # -c limpia la caché para que lea el .env
```
Variables (.env): `EXPO_PUBLIC_FIREBASE_API_KEY`, `..._AUTH_DOMAIN`, `..._PROJECT_ID`,
`..._STORAGE_BUCKET`, `..._MESSAGING_SENDER_ID`, `..._APP_ID`. **No subas el .env a GitHub** (ponlo en .gitignore).

## 2. Roles (guardados en Firestore: users/{uid}.rol)
- `usuario`: solo ve los productos (rol por defecto al registrarse).
- `trabajador`: ve, crea y edita productos.
- `admin` (uno solo): todo, incluido eliminar.
El rol se cambia a mano en Firebase Console > Firestore > users > (documento) > campo `rol`.

## 3. Imágenes
Reemplaza los archivos de `assets/productos/` conservando el nombre (hamburguesa.png, pizza.png...).
Un producto nuevo puede usar un enlace `https://...` en el campo Imagen.

## 4. Generar el APK
```bash
npm install -g eas-cli
eas login
eas env:create        # crea cada variable EXPO_PUBLIC_FIREBASE_* (visibilidad: plain text o sensitive)
eas build -p android --profile preview
```
Al terminar, EAS entrega un enlace para descargar el .apk e instalarlo en el celular.
(El .env no se sube a EAS, por eso las variables se crean con `eas env:create`.)
