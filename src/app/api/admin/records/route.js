import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

export const dynamic = 'force-dynamic'; // Evitar que Next.js guarde esta ruta en caché para tener siempre datos en vivo

export async function GET() {
    try {
        // Buscar todos los registros en la base de datos
        const records = await prisma.record.findMany({
            include: {
                user: true, // Que nos traiga también el nombre y datos del empleado asociado
            },
            orderBy: {
                timestamp: 'desc', // Los más recientes primero
            },
        });

        return NextResponse.json({ success: true, records });
    } catch (error) {
        console.error('Error recuperando los fichajes:', error);
        return NextResponse.json({ success: false, error: 'No se pudo conectar a la base de datos' }, { status: 500 });
    }
}
