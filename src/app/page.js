'use client';

import React, { useState, useEffect } from 'react';
import { QRCodeSVG } from 'qrcode.react';
import { ShieldCheck, KeyRound, Clock } from 'lucide-react';
import './globals.css';

export default function Home() {
  const [token, setToken] = useState('');
  const [countdown, setCountdown] = useState(15);
  const [currentTime, setCurrentTime] = useState('');

  const generateToken = () => {
    // Basic random token logic (in a real app this could call an API to generate a secure temporal token in the DB)
    const randomToken = Math.random().toString(36).substring(2, 15) + Date.now().toString(36);
    setToken(randomToken);
  };

  useEffect(() => {
    generateToken();
    setCurrentTime(new Date().toLocaleTimeString());

    const interval = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          generateToken();
          return 15;
        }
        return prev - 1;
      });
      setCurrentTime(new Date().toLocaleTimeString());
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const [qrUrl, setQrUrl] = useState('');

  useEffect(() => {
    // Only access window.location.origin on the client side
    setQrUrl(`${window.location.origin}/fichar?token=${token}`);
  }, [token]);

  return (
    <>
      <header>
        <div className="brand">
          <KeyRound size={28} />
          <span>Antigravity Kiosko</span>
        </div>
        <div className="nav-icons" style={{ display: 'flex', gap: '1rem', color: 'var(--primary)', alignItems: 'center' }}>
          <Clock size={20} />
          <span style={{ fontWeight: '500' }}>{currentTime}</span>
        </div>
      </header>

      <main>
        <div className="card" style={{ maxWidth: '600px' }}>
          <h2 style={{ marginBottom: '0.5rem' }}>Sistema de Control de Accesos</h2>
          <p style={{ color: 'var(--foreground)', opacity: 0.7, marginBottom: '2rem', textAlign: 'center' }}>
            Escanea el código QR con tu teléfono móvil personal para registrar tu jornada.
          </p>

          <div style={{ backgroundColor: 'white', padding: '1.5rem', borderRadius: '1rem', border: '1px solid var(--border)', marginBottom: '1.5rem', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            {qrUrl ? (
              <>
                  <QRCodeSVG value={qrUrl} size={320} level="H" includeMargin={true} />
                  <p style={{ marginTop: '1rem', fontSize: '0.85rem', color: '#64748b', wordBreak: 'break-all', textAlign: 'center' }}>
                      {qrUrl}
                  </p>
                  {qrUrl.includes('localhost') && (
                      <div style={{ marginTop: '1rem', padding: '0.75rem', backgroundColor: '#fee2e2', color: '#b91c1c', borderRadius: '0.5rem', fontSize: '0.9rem', textAlign: 'center', fontWeight: 'bold' }}>
                          ⚠️ ATENCIÓN: Estás viendo esta pantalla usando "localhost". <br />
                          El móvil no podrá escanear esto. Abre en este ordenador la dirección:<br/>
                          <span style={{ fontSize: '1.1rem', color: '#991b1b' }}>http://10.51.74.203:3000</span>
                      </div>
                  )}
              </>
            ) : (
              <div style={{ width: '320px', height: '320px', backgroundColor: '#f1f5f9' }} />
            )}
          </div>

          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', color: '#64748b' }}>
            <ShieldCheck size={20} style={{ color: 'var(--success)' }} />
            <span>Código seguro rotatorio. Auto-actualización en: <strong style={{ color: 'var(--foreground)' }}>{countdown}s</strong></span>
          </div>
        </div>
      </main>
    </>
  );
}
