'use client';

import React, { useState, useEffect } from 'react';
import { LogIn, LogOut, CheckCircle, Smartphone } from 'lucide-react';
import '../globals.css';

export default function FicharMobilePage() {
    const [loading, setLoading] = useState(true);
    const [token, setToken] = useState(null);
    const [status, setStatus] = useState(null); // 'success', 'error'

    useEffect(() => {
        // Read the token from the URL parameters
        const params = new URLSearchParams(window.location.search);
        const tokenParam = params.get('token');

        if (tokenParam) {
            setToken(tokenParam);
            // In a real app we would validate the token against our Database Here
        }
        setLoading(false);
    }, []);

    const handleAction = async (actionType) => {
        setLoading(true);
        try {
            const response = await fetch('/api/records', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ actionType, token })
            });
            const data = await response.json();

            setLoading(false);
            if (data.success) {
                setStatus({
                    type: 'success',
                    message: actionType === 'ENTRADA' ? 'Entrada registrada a las ' : 'Salida registrada a las '
                });
            } else {
                alert('No se pudo guardar el fichaje en la Base de Datos');
            }
        } catch (error) {
            setLoading(false);
            alert('Error de conexión con el servidor');
        }
    };

    if (loading) {
        return (
            <main style={{ justifyContent: 'center', height: '100vh', display: 'flex' }}>
                <p>Cargando información segura...</p>
            </main>
        );
    }

    if (!token) {
        return (
            <main style={{ justifyContent: 'center', height: '100vh', display: 'flex' }}>
                <div className="card" style={{ maxWidth: '400px', borderColor: 'var(--danger)' }}>
                    <h2 style={{ color: 'var(--danger)' }}>Error ❌</h2>
                    <p>El código QR escaneado no es válido o está caducado. Por favor, vuelva a escanear el Kiosko principal.</p>
                </div>
            </main>
        );
    }

    return (
        <main style={{ flex: 1, padding: '1rem', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            {status ? (
                <div className="card" style={{ maxWidth: '400px', backgroundColor: 'var(--success)', color: 'white', border: 'none' }}>
                    <CheckCircle size={80} style={{ marginBottom: '1.5rem', opacity: 0.9 }} />
                    <h2 style={{ color: 'white' }}>¡Fichaje Correcto!</h2>
                    <p style={{ fontSize: '1.1rem', textAlign: 'center' }}>
                        {status.message}
                        <strong>{new Date().toLocaleTimeString()}</strong>
                    </p>
                    <p style={{ marginTop: '2rem', opacity: 0.7 }}>Ya puedes cerrar esta pestaña.</p>
                </div>
            ) : (
                <div className="card" style={{ maxWidth: '400px' }}>
                    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', marginBottom: '2rem' }}>
                        <Smartphone size={40} style={{ color: 'var(--primary)', marginBottom: '1rem' }} />
                        <span style={{ color: 'var(--primary)', fontWeight: 'bold' }}>Empleado Autenticado</span>
                        <h2>¿Qué deseas registrar?</h2>
                    </div>

                    <button
                        className="btn"
                        style={{ marginBottom: '1rem', height: '60px', fontSize: '1.2rem', backgroundColor: 'var(--success)' }}
                        onClick={() => handleAction('ENTRADA')}
                    >
                        <LogIn size={24} />
                        Fichar Entrada
                    </button>

                    <button
                        className="btn"
                        style={{ height: '60px', fontSize: '1.2rem', backgroundColor: 'transparent', color: 'var(--foreground)', border: '2px solid var(--border)' }}
                        onClick={() => handleAction('SALIDA')}
                    >
                        <LogOut size={24} />
                        Fichar Salida
                    </button>
                </div>
            )}
        </main>
    );
}
