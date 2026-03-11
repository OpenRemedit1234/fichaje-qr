# Funcionamiento de la Aplicación de Fichaje (Antigravity Accesos)

Este documento detalla la arquitectura, el flujo de usuario y la lógica subyacente del sistema de fichaje construido con **Next.js**, **Prisma**, y **Vanilla CSS**.

## Arquitectura General

El sistema está diseñado bajo un modelo de **Kiosko Central**. A diferencia de las aplicaciones tradicionales donde el administrador escanea el carnet o móvil de cada empleado uno por uno, aquí es el empleado quien, de forma autónoma, utiliza la cámara de su smartphone personal para registrar su asistencia contra una pantalla central ("El Kiosko").

El proyecto se divide en tres piezas fundamentales:
1.  **La Pantalla Kiosko (Frontend):** (`src/app/page.js`) - Un monitor/tablet fijo en la entrada de la empresa.
2.  **La Interfaz Móvil del Empleado (Frontend Móvil):** (`src/app/fichar/page.js`) - Lo que ve el trabajador en su teléfono.
3.  **La API y Base de Datos (Backend):** (`src/app/api/records/route.js` y Prisma/SQLite) - El cerebro que valida y guarda de forma persistente la información.

---

## 🏗️ 1. La Pantalla Kiosko (Sistema Rotatorio de Códigos QR)

El archivo `page.js` principal funciona como un letrero digital continuo.

### Mecánica del QR
Para garantizar la **integridad de los datos** (evitar que un empleado envíe foto del QR por WhatsApp a un amigo para que el amigo "fiche por él" remotamente), la aplicación no muestra un código QR estático (como una pegatina en la pared). En su lugar:
-   Un temporizador (`setInterval`) interno de React cuenta regresivamente **15 segundos** (mostrando una animación en vivo).
-   Cada vez que expira, genera un nuevo *Token Aleatorio criptográfico* (cadena de letras/números).
-   A través de la librería `qrcode.react`, dibuja instantáneamente este token como un código QR dinámico brillante en el centro de la pantalla, que apunta a una URL como esta: 
    *`http://tu-empresa.com/fichar?token=a8s7d6f5...`*

> [!IMPORTANT]
> Para que el código QR sea válido en el móvil, el Kiosko debe ser visualizado en el servidor usando su **IP Local** (ej. `10.10.0.65`) y el puerto 3000 debe estar abierto en el **Firewall de Windows**.

---

## 📱 2. La Experiencia del Empleado (Interfaz Móvil)

El empleado llega a su puesto de trabajo, enciende la cámara de fotos normal de su teléfono inteligente (Android/iOS) y apunta al Kiosko.
Su dispositivo detectará la URL embebida en la imagen y le sugerirá abrir el navegador.

1.  **Recepción y Seguridad (`src/app/fichar/page.js`)**:
    -   Al abrir el enlace en Safari o Chrome, la aplicación de Next.js lee la variable (`?token=...`) que venía adjunta.
    -   *Nota de diseño:* En producción, si el token ya expiró en el servidor, mostrará el archivo en estado de Error o Caducidad (Bloqueando fichajes ilegítimos).
2.  **Los Botones de Acción**:
    -   Si el token es válido, se le presenta una pantalla grande e intuitiva diseñada con Vanilla CSS ("Mobile-First").
    -   Tendrá dos botones mastodónticos diferenciados por color (Verde para `ENTRADA` de Lucide-Icons, Blanco para `SALIDA`).
3.  **Realización de Fichaje (`fetch` API)**:
    -   Al pulsar sobre uno, la página envía silenciosamente una petición de red con la información necesaria a nuestro "cerebro" (el servidor NodeJS local) esperando la validación.
    -   Tras procesarlo, la página web móvil muestra un gran tick de éxito y se cierra / despide al empleado.

---

## 🧠 3. La API (Backend) y Almacenamiento con Prisma (Database)

El cerebro de todas las gestiones de almacenamiento ocurre en la ruta silenciosa e invisible (`src/app/api/records/route.js`).
Esto recibe los datos brutos del empleado que pulsó el botón.

### Prisma (ORM / Modelado)
El proyecto ha sido configurado en `schema.prisma` para conectarse a un archivo emulando motor ligero tipo **SQLite** (`dev.db`). No requiere engorrosas configuraciones ni licencias como Oracle o SQLServer.
*Nota técnica: Se ha fijado la versión estable 6.4.1 de Prisma, ya que versiones superiores (v7+) generaban incompatibilidades con Next.js (Error 500 al no construir el cliente correctamente).*

Este esquema define las dos piezas de lego principales:

*   **Tabla `User` (Empleado):** Gestiona su Identificador y Nombre.
*   **Tabla `Record` (El Fichaje en crudo):** Archiva una entrada o salida individual en el tiempo atada al usuario específico (`user @relation`).

### La Lógica de Operación Automática
Dado que estamos en la fase Beta y no existe módulo explícito de inicio de sesión o creación visual de RRHH para dar de alta perfiles concretos:
1.  El servidor comprueba constantemente si existe alguna persona en la base de datos de Prisma (`prisma.user.findFirst()`).
2.  Si la empresa y el libro están vacíos, inyecta él mismo un perfil fantasma denominado **"Empleado de Prueba"** a nivel de código duro.
3.  Finalmente ejecuta el comando final (CREATE de persistencia). Genera un bloque con el `userId`, escribe si fue marcación Entrada/Salida usando la hora atómica interna del procesador informático para blindarlo contra relojes trucados o adelantados de los móviles, y devuelve éxito hacia la vista anterior.


## 📊 4. Panel de Administración y Visualización de RRHH

Para que la directiva o contabilidad pueda monitorear los turnos, hemos implementado una sección "sólo para ojos autorizados".
*   **La Vista `/admin`**: Aterrizando en esa ruta, el navegador pinta instantáneamente una matriz/tabla moderna con la hora real y estado (Entrada Verde, Salida Roja).
*   **Auto-Refresco Asíncrono**: Hemos usado `setInterval(10s)` encapsulado en un `useEffect`. Si el encargado de sala deja ese panel en su monitor, **la lista mutará frente a sus ojos cada vez que algún operario en la calle/zona escané de éxito su código**, sin forzarlo a apretar constantemente F5 (Refrescar).

## Conclusión
El esquema base es limpio, robusto y se enfoca en que nadie enchufe hardware propietario; se apalanca completamente en las **pantallas que la gente ya posee** (sus teléfonos), procesando los fichajes transparentemente hacia un monitor principal donde todo queda debidamente rubricado.
