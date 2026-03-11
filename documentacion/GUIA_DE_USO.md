# Guía de Uso Paso a Paso: Registro de Jornada

Sigue estas instrucciones para utilizar el sistema correctamente entre tu ordenador (Kiosko) y los teléfonos de los empleados.

## Paso 1: Preparación en el Ordenador (El Kiosko)
1. Abre la terminal en la carpeta del proyecto y ejecuta: `npm run dev`.
2. En el navegador del ordenador, abre la dirección IP de tu máquina (Ejemplo: `http://10.10.0.65:3000`). 
   * **IMPORTANTE:** No uses "localhost" si quieres que el móvil funcione.
3. Verás la pantalla del Kiosko con un código QR que cambia cada 15 segundos. Esta pantalla debe quedar visible para los empleados.

## Paso 2: Acción del Empleado (El Móvil)
1. El empleado debe estar conectado al **mismo Wi-Fi** que el ordenador.
2. Abre la aplicación de cámara de su móvil y apunta al código QR de la pantalla.
3. Toca el enlace amarillo/emergente que aparece en el móvil.
4. Se abrirá una página web con dos botones: **"Fichar Entrada"** y **"Fichar Salida"**.
5. El empleado pulsa el botón correspondiente. Aparecerá un mensaje de "¡Fichaje Correcto!" con la hora.

## Paso 3: Verificación del Administrador (Panel de Control)
1. En el ordenador, abre otra pestaña en el navegador con la dirección: `http://10.10.0.65:3000/admin`.
2. Verás la lista de todos los empleados que han fichado.
3. La lista se actualiza sola cada 10 segundos, no necesitas tocar nada.

---

### ⚠️ Troubleshooting (Si algo falla)
- **El móvil se queda "Cargando" sin llegar a mostrar los botones:** 
  - *Causa habitual:* Windows ha detectado tu conexión Wi-Fi como "Red Pública" y bloquea por completo la web del puerto 3000.
  - *Solución exprés:* Haz clic en el icono del Wi-Fi de tu ordenador, ve a las propiedades de tu red y cambia el "Perfil de red" de *Pública* a **"Privada"**.
- **El QR dice "localhost":** Asegúrate de que en el ordenador estás viendo la página a través de la IP (Ej: `10.51.74.203`) y no de la palabra "localhost".
- **El móvil da "Error de conexión con el servidor":** Ambos dispositivos (Móvil y Ordenador) **DEBEN** estar usando la misma red local Wi-Fi. Si el ordenador usa la IP de una VPN de empresa, el móvil no podrá comunicarse con él.
