'use client';

import React, { useState, useEffect } from 'react';
import { LayoutDashboard, Users, Clock, AlertCircle, Download } from 'lucide-react';
import * as XLSX from 'xlsx';
import '../globals.css';

export default function AdminPanel() {
    const [records, setRecords] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const fetchRecords = async () => {
        try {
            const res = await fetch('/api/admin/records');
            const data = await res.json();

            if (data.success) {
                setRecords(data.records);
                setError(null);
            } else {
                setError(data.error || 'Código de error desconocido');
            }
        } catch (err) {
            setError('Error al intentar conectar con el servidor local');
        } finally {
            setLoading(false);
        }
    };

    const downloadExcel = () => {
        if (records.length === 0) return;

        const dataForExcel = records.map(record => {
            const dateObj = new Date(record.timestamp);
            return {
                'Empleado': record.user?.name || 'Desconocido',
                'Tipo': record.type,
                'Fecha': dateObj.toLocaleDateString(),
                'Hora': dateObj.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })
            };
        });

        const worksheet = XLSX.utils.json_to_sheet(dataForExcel);
        const workbook = XLSX.utils.book_new();
        XLSX.utils.book_append_sheet(workbook, worksheet, "Fichajes");

        const dateStr = new Date().toISOString().split('T')[0];
        XLSX.writeFile(workbook, `Fichajes_${dateStr}.xlsx`);
    };

    useEffect(() => {
        fetchRecords();

        // Auto-actualizar la tabla cada 10 segundos
        const intervalId = setInterval(fetchRecords, 10000);
        return () => clearInterval(intervalId);
    }, []);

    return (
        <div style={{ backgroundColor: 'var(--background)', minHeight: '100vh', width: '100%' }}>
            <header>
                <div className="brand">
                    <LayoutDashboard size={28} />
                    <span>Panel de RRHH / Admin</span>
                </div>
            </header>

            <main style={{ maxWidth: '1000px', display: 'flex', justifyContent: 'center', width: '100%' }}>
                <div className="card" style={{ maxWidth: '100%', alignItems: 'flex-start' }}>

                    {/* Encabezado e Insights del Dashboard */}
                    <div style={{ display: 'flex', justifyContent: 'space-between', width: '100%', marginBottom: '2rem', alignItems: 'center' }}>
                        <h2 style={{ margin: 0, textAlign: 'left' }}>Registro Histórico de Accesos</h2>
                        <div style={{ display: 'flex', gap: '1rem' }}>
                            <div style={{ padding: '0.5rem 1rem', backgroundColor: 'rgba(59, 130, 246, 0.1)', color: 'var(--primary)', borderRadius: '0.5rem', fontWeight: 'bold' }}>
                                Fichajes Totales: {records.length}
                            </div>
                            <button
                                onClick={downloadExcel}
                                disabled={records.length === 0 || loading}
                                style={{
                                    display: 'flex', alignItems: 'center', gap: '0.5rem',
                                    padding: '0.5rem 1rem', backgroundColor: (records.length === 0 || loading) ? '#cbd5e1' : '#10b981',
                                    color: 'white', border: 'none', borderRadius: '0.5rem',
                                    fontWeight: 'bold', cursor: (records.length === 0 || loading) ? 'not-allowed' : 'pointer',
                                    transition: 'background-color 0.2s'
                                }}
                            >
                                <Download size={18} />
                                Exportar Excel
                            </button>
                        </div>
                    </div>

                    {/* Gestión del estado Visual (Carga, Errores y Vacio) */}
                    {loading && records.length === 0 ? (
                        <div style={{ padding: '3rem', width: '100%', textAlign: 'center', color: '#64748b' }}>
                            <Clock size={40} className="animate-pulse" style={{ margin: '0 auto 1rem auto' }} />
                            <p>Cargando información segura desde Prisma...</p>
                        </div>
                    ) : error ? (
                        <div className="status-message error" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}>
                            <AlertCircle size={20} />
                            {error}
                        </div>
                    ) : records.length === 0 ? (
                        <div style={{ padding: '3rem', width: '100%', textAlign: 'center', color: '#64748b', border: '2px dashed var(--border)', borderRadius: '0.5rem' }}>
                            <Users size={40} style={{ margin: '0 auto 1rem auto', opacity: 0.5 }} />
                            <p>Aún no hay ningún fichaje registrado en el sistema.</p>
                            <span style={{ fontSize: '0.9rem', marginTop: '0.5rem', display: 'block' }}>Ve a la página principal del Kiosko y escanea el QR.</span>
                        </div>
                    ) : (

                        /* Tabla Principal de Datos */
                        <div style={{ width: '100%', overflowX: 'auto' }}>
                            <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                                <thead>
                                    <tr style={{ borderBottom: '2px solid var(--border)' }}>
                                        <th style={{ padding: '1rem', color: '#64748b', fontWeight: 600 }}>EMPLEADO</th>
                                        <th style={{ padding: '1rem', color: '#64748b', fontWeight: 600 }}>TIPO</th>
                                        <th style={{ padding: '1rem', color: '#64748b', fontWeight: 600 }}>FECHA</th>
                                        <th style={{ padding: '1rem', color: '#64748b', fontWeight: 600 }}>HORA</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {records.map((record) => {
                                        const dateObj = new Date(record.timestamp);
                                        const isEntrada = record.type === 'ENTRADA';

                                        return (
                                            <tr key={record.id} style={{ borderBottom: '1px solid var(--border)' }}>
                                                <td style={{ padding: '1rem', fontWeight: 500 }}>
                                                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                                                        <div style={{
                                                            width: '35px', height: '35px', borderRadius: '50%', backgroundColor: 'var(--primary)',
                                                            color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center',
                                                            fontSize: '0.9rem', fontWeight: 'bold'
                                                        }}>
                                                            {record.user?.name?.charAt(0).toUpperCase() || '?'}
                                                        </div>
                                                        {record.user?.name || 'Usuario borrado/Desconocido'}
                                                    </div>
                                                </td>
                                                <td style={{ padding: '1rem' }}>
                                                    <span style={{
                                                        padding: '0.35rem 0.85rem',
                                                        borderRadius: '999px',
                                                        fontSize: '0.85rem',
                                                        fontWeight: 600,
                                                        backgroundColor: isEntrada ? 'rgba(34, 197, 94, 0.1)' : 'rgba(239, 68, 68, 0.1)',
                                                        color: isEntrada ? 'var(--success)' : 'var(--danger)'
                                                    }}>
                                                        {isEntrada ? '🟢 ENTRADA' : '🔴 SALIDA'}
                                                    </span>
                                                </td>
                                                <td style={{ padding: '1rem', color: '#64748b', fontWeight: 500 }}>
                                                    {dateObj.toLocaleDateString()}
                                                </td>
                                                <td style={{ padding: '1rem', fontWeight: 600, color: 'var(--foreground)' }}>
                                                    {dateObj.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })}
                                                </td>
                                            </tr>
                                        );
                                    })}
                                </tbody>
                            </table>
                        </div>
                    )}
                </div>
            </main>
        </div>
    );
}
