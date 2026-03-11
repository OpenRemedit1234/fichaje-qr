import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma'; // Usamos el alias de importación configurado

export async function POST(request) {
    try {
        const data = await request.json();
        const { actionType, token } = data; // En un caso real, validaríamos el token aquí

        // ALERTA DE LOGICA DE PRUEBA: 
        // Como aún no tenemos sistema de login de usuarios, si no hay usuarios en la BD
        // crearemos un "Empleado de Prueba" y le asociaremos el fichaje siempre a él.
        let user = await prisma.user.findFirst();
        if (!user) {
            user = await prisma.user.create({
                data: { name: 'Empleado de Prueba' }
            });
            console.log('Creado empleado de prueba automático:', user.name);
        }

        // Registramos la entrada o salida
        const newRecord = await prisma.record.create({
            data: {
                userId: user.id,
                type: actionType // 'ENTRADA' o 'SALIDA'
            }
        });

        return NextResponse.json({ success: true, record: newRecord });
    } catch (error) {
        console.error('Error guardando el fichaje:', error);
        return NextResponse.json({ success: false, error: 'Database error' }, { status: 500 });
    }
}
