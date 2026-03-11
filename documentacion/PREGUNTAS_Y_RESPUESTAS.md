# Registro de Preguntas y Respuestas (Sistema de Fichaje)

Este documento recopila de forma cronológica la interacción, decisiones estructurales y consultas resueltas durante la creación del proyecto **Antigravity Accesos**.

---

### 1. Establecimiento de Reglas Iniciales
**Pregunta/Petición:** *"Quiero que crees normas para tu funcionamiento. Redacta una propuesta inicial."*
**Respuesta:** Se propuso un borrador de reglas centrado en: Comunicación en español y clara, Código limpio (`camelCase`, Vanilla CSS), Seguridad (operaciones destructivas con permiso previo en Windows) e Iteración de las normas.

**Petición adicional:** *"Quiero que a estas reglas se le ponga una extra que es que cada vez que vayas a realizar una accion debes de ponerme primero el mensaje 'Esperando su confirmación'."*
**Respuesta/Acción:** Se actualizó `REGLAS.md` añadiendo la regla "Protocolo de Ejecución Estricto", obligando a Antigravity a siempre detenerse y esperar la confirmación explícita del usuario antes de ejecutar operaciones o manipular archivos.

---

### 2. Definición del Proyecto (Brainstorming Técnico)
**Petición:** *"Crea una aplicacion de Antigravity para controlar los accesos a la empresa. Se fichará mediante escaneo de QR. Súbelo a Github."*
**Respuesta (Planificación):** Se propuso la arquitectura tecnológica:
- *Framework Base:* Next.js (Fullstack, agrupa frontend y lógica de servidor).
- *Base de Datos:* SQLite con Prisma ORM (Ideal para empezar ágil).
- *Lector QR:* Librerías web puras (Sin necesidad de Apps de Android/iOS nativas).
- *Estilos:* CSS Vanilla (Nativo) puro, con diseño premium.

**Pregunta técnica:** *"Puedes hacerlo pero luego quiero que me expliques como se subirá a GitHub y como funciona exactamente lo que estás haciendo con las aplicaciones que utilizas."*
**Respuesta:** Se detuvo el proceso por la falta de Node.js en la máquina. Se ofreció una explicación detallada:
- **Next.js:** Ahorra tener que configurar un backend separado de la interfaz visual web.
- **SQLite + Prisma:** Prisma traduce el código moderno directamente a base de datos de manera legible.
- **GitHub:** Se explicó el ciclo de Git: `git init`, `bundle/commit`, enlazado con el repositorio remoto de GitHub y `push`.

---

### 3. Problemas de Entorno e Instalación Base
**Petición/Reporte:** *"El instalador da error de PowerShell / Node no se reconoce"* (Se reportaron varios errores con permisos PowerShell y problemas con NPX/Node).
**Respuesta:** Se ajustaron los comandos para ser ejecutados mediante "CMD" clásico (eludiendo las políticas estrictas de scripts de PowerShell) y se sorteó el problema estricto de nomenclatura impidiendo usar mayúsculas/espacios ("Sistema de fichaje") creando una subcarpeta lícita para NPM (`sistema-fichaje`).
**Petición:** *"La instalación se ha colgado y quiero ver el proceso en primer plano. ¿Cómo sé cuándo termina?"*
**Respuesta:** Antigravity cortó su ejecución automática oculta e indicó al usuario cómo abrir CMD (`cd` a la carpeta) y lanzar él mismo `npm install` de forma sincrónica, ya que por defecto los agentes operan sin una interfaz gráfica que refleje barras de progreso directas.

---

### 4. Giro de Arquitectura: Del "Móvil Escáner" al "Kiosko Central"
**Petición inicial de Antigravity:** *"Instalaremos `html5-qrcode` para activar la cámara del dispositivo móvil u ordenador de la empresa para leer QR."*
**Aclaración del usuario:** *"Pero el escaneo QR lo realizaré yo con mi móvil... quiero que la página genere un QR y que al escanearlo mi móvil se registre según el móvil que utilice, ya que será un QR que lo leerán varios empleados"*
**Respuesta (Cambio de Rumbo Radical):** 
Antigravity propuso el "Modelo Kiosko Rotatorio".
- **En lugar de la cámara web pidiendo permisos**, la pantalla principal del local muestra un Código QR recargable periódicamente (para evitar trampas / fotos).
- Se desinstaló la librería lectora en favor de un generador de QRs (`qrcode.react`).
- El empleado llega, usa su *propia cámara normal* del móvil (sin instalar nada extra), escanea e ingresa a una "ruta móvil" (`/fichar?token=XYZ...`) de la aplicación Next.js alojada en red. Tras esto pulsa un botón (Entrada/Salida) validándose en el sistema.

---

### 5. Configuración de Base de Datos y Limpieza
**Petición:** *"Avanza, haz los cambios necesarios."*
**Respuesta:**
- Se instaló globalmente la herramienta `@prisma/client`.
- Se configuró la base de datos `dev.db` en SQLite.
- Se esquematizó el modelo `User` y `Record`.
- Se generaron los archivos `src/lib/prisma.js` (Conexión estable a nivel servidor Next) y `src/app/api/records/route.js` (La "API" que inserta en la base de datos).
- Como paso de post-producción, se solicitaron y ejecutaron acciones de **limpieza de archivos muertos** provenientes del Next.js virgen (ej. `page.module.css`).

---

### 6. Panel de Administración y Visualización
**Petición:** *"Quiero el panel para ver y listar todos los fichajes guardados."*
**Respuesta:** Se construyó un Dashboard moderno (Panel RRHH) en `/admin` que lee la información de los registros almacenados en Prisma.
- Se implementó la vista `admin/page.js` para renderizar los fichajes en forma de tabla.
- Se creó la ruta de la API `api/admin/records/route.js` asegurando que devuelva los registros con método de lectura dinámica, sin usar caché de Next.js, listándolos desde el más nuevo al más antiguo.
- Se añadió funcionalidad de **auto-refresco (cada 10 segundos)** para que el administrador pueda ver los fichajes entrando en falso tiempo real.

---

### 7. Configuración de Red y Firewall
**Problema:** *"Al escanear el QR mi móvil se queda cargando o me sale localhost."*
**Respuesta:** Se identificaron dos causas:
- **Uso de Localhost:** Se explicó que el Kiosko debe abrirse con la **IP del ordenador** (ej. `10.10.0.65`) para que el QR apunte correctamente al servidor y no a "sí mismo" en el móvil.
- **Firewall de Windows:** Se detectó que Windows bloquea el puerto 3000 por seguridad. Se intentó abrir por comando `netsh`, pero requiere privilegios de administrador. Se indicó al usuario cómo abrir el puerto 3000 de forma manual para permitir el tráfico entrante del móvil.

---

### 8. Errores Críticos 500 y Conectividad cruzada
**Problema del Usuario:** *"El móvil me dice 'Error de conexión' (Error 500 en servidor) al intentar fichar y la IP del PC 10.10.x.x no funciona en el móvil conectado al Wi-Fi".*
**Resolución Arquitectónica:**
1. **Conflicto de Redes (Wi-Fi vs VPN):** Se descubrió que la IP `10.10.x.x` pertenecía al túnel VPN de la empresa, aislada del Wi-Fi público de la casa donde conectaba el móvil. Se enseñó al usuario a usar la IP de red local (ej. `192...` o `10.51.x.x`).
2. **Error 500 (Incompatibilidad Motor Base de Datos):** Tras corregir la IP, la web renderizaba pero estrellaba el servidor. La versión puntera de `Prisma (v7.4.2)` presentaba bugs en el constructor con Next.js (`PrismaClientConstructorValidationError`). Se hizo un downgrade a `6.4.1` (estable), devolviendo la salud al flujo.

---

### 9. El Firewall Invisible: WiFi 'Pública' vs 'Privada'
**Problema del Usuario:** *"He cambiado de WiFi al que me indicaste, el QR carga correctamente la nueva IP (10.51.74.203), pero el móvil se queda cargando eternamente la página".*
**Resolución Técnica:**
Tras depurar los puertos del ordenador (`netstat`), se confirmó que Node/Next.js sí estaba escuchando en `0.0.0.0:3000`. Sin embargo, Windows catalogó el nuevo Wi-Fi conectado como **"Red Pública"**, en la cual bloquea proactivamente todas las peticiones entrantes. Se indicó al usuario que cambiara el perfil de su conexión Wi-Fi desde los Ajustes de Windows a **"Red Privada"**. Tras esto, el móvil pudo acceder instantáneamente al kiosko. 
También se integró advertencia gigante por si se carga la base desde "localhost" y se eliminó documentación innecesaria (como el README genérico de Next.js) a petición del usuario.
