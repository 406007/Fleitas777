'use client'; 

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
// --- CORRECCIÓN CLAVE AQUÍ ---
import SidebarExample from './SidebarExample.js'; 

export default function ProyectoLayout({ children }: { children: React.ReactNode }) {
    const router = useRouter();
    const [isAuthenticated, setIsAuthenticated] = useState(false);

    useEffect(() => {
        const session = sessionStorage.getItem('isAuthenticated'); 
        
        if (session === 'true') {
            setIsAuthenticated(true);
        } else {
           
            router.replace('/login'); 
        }
    }, [router]);

    if (!isAuthenticated) {
        return <div>Cargando...</div>; 
    }

    // --- Si está autenticado, renderiza el layout normal ---
    const layoutStyle = {
        display: 'flex', 
        minHeight: '100vh', 
        backgroundImage: 'url("/Imagenes/Imagen3.png")', 
        backgroundSize: 'cover',          
        backgroundPosition: 'center',     
        backgroundRepeat: 'no-repeat',    
        backgroundAttachment: 'fixed'     
    };

    const mainStyle = {
        flex: 1, 
        padding: '2rem'
    };

    return (
        <div style={layoutStyle}>
            <SidebarExample />
            <main style={mainStyle}>
                {children} 
            </main>
        </div>
    );
}