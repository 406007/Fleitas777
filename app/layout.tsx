import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google"; 
import "./globals.css"; 
import '@coreui/coreui/dist/css/coreui.min.css';
const geistSans = Geist({
    variable: "--font-geist-sans",
    subsets: ["latin"],
});

const geistMono = Geist_Mono({
    variable: "--font-geist-mono",
    subsets: ["latin"],
});

export const metadata: Metadata = {
    title: "Sistema de Inventario Jullito", 
    description: "Aplicación de gestión de inventario para Ferreteria Jullito",
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
       
        <html lang="es"> 
            <body
                className={`${geistSans.variable} ${geistMono.variable} antialiased`}
            >
                {children} 
            </body>
        </html>
    );
}