# Guía de Instalación ("Antigravity Accesos")

Sigue estos pasos para instalar y hacer funcionar el **Sistema de Control de Accesos (Fichaje por QR)** en cualquier ordenador (Windows, Mac o Linux) partiendo desde absoluto cero.

## 📌 Requisitos Previos

Antes de empezar, necesitas tener instaladas estas dos herramientas en tu ordenador:
1. **Node.js (LTS)**: Es el "motor" que mueve nuestra aplicación web.
   - Descárgalo desde: [nodejs.org](https://nodejs.org/)
   - Instálalo (Acepta las configuraciones por defecto, "Siguiente, Siguiente...").
2. **Git (Opcional pero recomendado)**: Para poder clonar el proyecto desde GitHub si lo guardas ahí.
   - Descárgalo desde: [git-scm.com](https://git-scm.com/)

---

## 🚀 1. Descargar o Copiar el Proyecto

Si ya tienes la carpeta `sistema-fichaje` en un pendrive o archivo ZIP, extráela en cualquier lugar (ej. el Escritorio).
Si vas a bajar el código de GitHub (en un futuro), usarías:
```bash
git clone https://github.com/tu-usuario/sistema-fichaje.git
```

Una vez tengas la carpeta del proyecto, ábrela en tu editor de código preferido (como **Visual Studio Code**) o abre directamente un "Símbolo del sistema" (CMD) desde esa misma carpeta.

---

## 📦 2. Instalar Dependencias del Sistema

Aunque tienes el código que nosotros escribimos, faltan las "librerías de terceros" pesadas (Next.js, Prisma, los Iconos de Lucide y el Creador de QR). Estas no se comparten por GitHub o ZIP para ahorrar espacio. 

Abre la terminal de tu ordenador (CMD) _asegurándote de estar dentro de la carpeta `sistema-fichaje`_ y ejecuta:

```bash
npm install prisma@^6.4.1 @prisma/client@^6.4.1
npm install
```
*(Espera un par de minutos a que la barra de descarga termine. Usamos Prisma v6.4.1 porque la versión 7+ presenta incompatibilidades críticas con servidores Next.js locales).*

---

## 🗄️ 3. Inicializar la Base de Datos (SQLite)

La aplicación usa una base de datos local llamada SQLite (a través de la herramienta Prisma). Esta base de datos no existe hasta que se ejecuta un comando inicial.

En la misma terminal, ejecuta:

```bash
npx prisma db push
```
- **¿Qué hace esto?**: Lee la estructura que diseñamos (`schema.prisma`) y fabrica automáticamente el archivo `.db` en tu sistema donde se guardarán los nombres y las horas de entrada/salida.

**Opcional - Ver tus datos en vivo:**
Si en algún momento futuro quieres explorar (borrar/editar datos visualmente) como si fuera excel de forma sencilla dentro del ordenador local usa:
```bash
npx prisma studio
```

---

## ▶️ 4. Iniciar el Servidor de Pruebas / Producción

Para probar que la aplicación que hemos fabricado funciona, y hacer que el QR y el panel sean visibles. 

Enciendo el motor de Next.js:
```bash
npm run dev
```

Te aparecerá en verde en la pantalla oscura un mensaje similar a este: `- ready started server on 0.0.0.0:3000, url: http://localhost:3000`.

Abre tu navegador (Chrome, Edge...) y pon esa misma URL web (`http://localhost:3000`).
¡Ya verás tu Kiosko de Códigos QR gigante funcionado!

Para ver la **tabla con el historial de todos los empleados que han fichado**, abre otra pestaña y navega a la URL:
`http://localhost:3000/admin`
Esta pestaña se actualizará mágicamente cada 10 segundos recabando la nueva información.

*(NOTA GENERAL)*: Para que tus empleados puedan fichar leyendo el Kiosko desde sus móviles dentro de la empresa, **los móviles y el ordenador (servidor) deben estar bajo la misma red Wi-Fi**. 

> [!WARNING]
> Si el móvil se queda "Cargando", debes abrir el **puerto 3000** en el Firewall de Windows del ordenador para permitir conexiones entrantes. De lo contrario, el cortafuegos rechazará la petición del móvil.
