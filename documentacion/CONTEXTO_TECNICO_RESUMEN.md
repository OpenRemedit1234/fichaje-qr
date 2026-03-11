# Contexto Técnico y Estado del Proyecto - Antigravity Accesos

Este archivo sirve como memoria de estado para reanudar el desarrollo sin pérdida de información ni interpretaciones libres.

## 1. Entorno de Desarrollo
- **Sistema Operativo:** Windows
- **Ruta del Proyecto:** `c:\Users\usuario\Desktop\Sistema de fichaje\sistema-fichaje`
- **Node.js:** v24.14.0 (Instalado en `C:\Program Files\nodejs`)
- **Framework:** Next.js (App Router, JavaScript, Sin Tailwind)
- **Base de Datos:** SQLite gestionada con Prisma ORM (v6.4.1 - Downgrade estable por incompatibilidad de v7 con Next.js).
- **Librerías Clave:** `qrcode.react` (Generación QR), `lucide-react` (Iconos), `@prisma/client`.

## 2. Arquitectura del Sistema
- **Vista Kiosko (`/`):** Genera un QR dinámico que rota cada 15 segundos con un token aleatorio.
- **Vista Móvil (`/fichar`):** Accedida por empleados vía QR. Permite elegir "ENTRADA" o "SALIDA".
- **API (`/api/records`):** Recibe el fichaje y lo guarda en `prisma/dev.db`. Si la BD está vacía, crea un "Empleado de Prueba".
- **Panel Admin (`/admin`):** Tabla con auto-refresco cada 10s que lista todos los registros.

## 3. Estado Actual y Bloqueo Resuelto
- **Servidor Activo:** Ejecutándose en puerto 3000 con Prisma v6.4.1.
- **Acceso Local (Wi-Fi):** Funciona correctamente a través de la IP de red local (ej. `10.51.74.203:3000`). Se forzó a Next.js a escuchar en `0.0.0.0` desde el `package.json`.
- **Problema de Conectividad Resuelto:** 
  1. *Conflicto de IP:* El móvil no conectaba porque el ordenador emitía por la IP de la VPN (`10.10.0.65`) en lugar del Wi-Fi.
  2. *Bloqueo de Firewall por Perfil de Red:* Al cambiar de Wi-Fi, Windows asignó el perfil "Red Pública", bloqueando radicalmente todo el tráfico entrante al puerto 3000. Se resolvió cambiando las propiedades de la red Wi-Fi en Windows a "Red Privada".
- **Problema de Base de Datos Resuelto:** La versión 7.4.2 de Prisma generaba un Error 500 al no construir correctamente el cliente en Next.js. El downgrade a 6.4.1 solucionó el fallo permitiendo guardar registros satisfactoriamente.

## 4. Tareas Pendientes Inmediatas
1. Implementar sistema de informes (Exportación a PDF/Excel).
2. Subir el código a GitHub.
