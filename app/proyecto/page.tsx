'use client'
import React, { useState, useCallback } from 'react'; //
import { useRouter } from 'next/navigation';
import { CButton } from '@coreui/react';
import WidgetStatsAExample from './WidgetStatsAExample'
import RelojDigital from './RelojDigital'
import { cilNotes} from '@coreui/icons' 

// Componente MiniChatbot
const MiniChatbot = ({ isOpen, onClose }) => {
    const [messages, setMessages] = useState([
        { text: "Hola! Soy tu asistente IA. ¿Qué quieres saber sobre productos o ventas?", sender: "bot" }
    ]);
    const [input, setInput] = useState('');
    
    const productCount = 15; 
    const salesCount = 12;    

    const handleSendMessage = useCallback(() => {
        if (input.trim() === '') return;

        const newUserMessage = { text: input, sender: "user" };
        setMessages(prevMessages => [...prevMessages, newUserMessage]);
        
        const normalizedInput = input.toLowerCase().trim();
        let botResponse = " Solo puedes preguntar sobre 'productos' o 'ventas'.";

        if (normalizedInput.includes('cuantos productos') || normalizedInput.includes('cantidad de productos') || normalizedInput.includes('productos')) {
            botResponse = `Actualmente hay ${productCount} productos registrados.`;
        } else if (normalizedInput.includes('cuantas ventas') || normalizedInput.includes('cantidad de ventas') || normalizedInput.includes('ventas realizadas') || normalizedInput.includes('ventas')) {
            botResponse = `Se han realizado ${salesCount} ventas en el período actual.`;
        }

        const newBotMessage = { text: botResponse, sender: "bot" };
        

        setTimeout(() => {
            setMessages(prevMessages => [...prevMessages, newBotMessage]);
        }, 500);

        setInput('');
    }, [input]);
    

    if (!isOpen) return null;

    return (
        <div style={{
            position: 'fixed',
            bottom: '20px',
            right: '20px',
            width: '300px',
            height: '400px',
            border: '1px solid #ccc',
            borderRadius: '10px',
            boxShadow: '0 4px 8px rgba(0, 0, 0, 0.1)',
            backgroundColor: 'white',
            zIndex: 1000,
            display: 'flex',
            flexDirection: 'column'
        }}>
            <div style={{
                padding: '10px',
                backgroundColor: '#20a8d8', 
                color: 'white',
                borderTopLeftRadius: '10px',
                borderTopRightRadius: '10px',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center'
            }}>
                <h5 style={{ margin: 0 }}>Asistente IA</h5>
                <CButton color="light" size="sm" onClick={onClose}>X</CButton>
            </div>
            <div style={{
                flexGrow: 1,
                padding: '10px',
                overflowY: 'auto',
                backgroundColor: '#f9f9f9'
            }}>
                {messages.map((msg, index) => (
                    <div key={index} style={{
                        marginBottom: '10px',
                        textAlign: msg.sender === 'user' ? 'right' : 'left'
                    }}>
                        <span style={{
                            display: 'inline-block',
                            padding: '8px 12px',
                            borderRadius: '15px',
                            backgroundColor: msg.sender === 'user' ? '#d9eef9' : '#e0e0e0',
                            maxWidth: '80%',
                            wordWrap: 'break-word',
                            fontSize: '0.9rem'
                        }} dangerouslySetInnerHTML={{ __html: msg.text }}></span>
                    </div>
                ))}
            </div>
            <div style={{
                padding: '10px',
                borderTop: '1px solid #ccc',
                display: 'flex'
            }}>
                <input
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyPress={(e) => {
                        if (e.key === 'Enter') {
                            handleSendMessage();
                        }
                    }}
                    placeholder="Escribe tu pregunta..."
                    style={{
                        flexGrow: 1,
                        padding: '8px',
                        borderRadius: '5px',
                        border: '1px solid #ccc',
                        marginRight: '5px'
                    }}
                />
                <CButton color="primary" onClick={handleSendMessage}>
                    Enviar
                </CButton>
            </div>
        </div>
    );
};



export default function Home() {
    const router = useRouter();
 
    const [isChatbotOpen, setIsChatbotOpen] = useState(false);

    const handleLogout = () => {
        sessionStorage.removeItem('isAuthenticated');


        router.replace('/login');
    };

    return (
        <>
           
            <div
                style={{
                    position: 'fixed',
                    bottom: '20px',
                    right: '20px',
                    zIndex: 1001, 
                }}
            >
                <CButton
                    color="info"
                    size="lg"
                    onClick={() => setIsChatbotOpen(!isChatbotOpen)}
                    style={{
                        borderRadius: '50%',
                        width: '60px',
                        height: '60px',
                        display: 'flex',
                        justifyContent: 'center',
                        alignItems: 'center',
                        boxShadow: '0 2px 5px rgba(0, 0, 0, 0.2)'
                    }}
                >
                
                </CButton>
            </div>

            {/* **Componente MiniChatbot** */}
            <MiniChatbot isOpen={isChatbotOpen} onClose={() => setIsChatbotOpen(false)} />


            <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                marginBottom: '1rem'
            }}>
                <h1 style={{ margin: 0 }}>Inicio</h1>
                <RelojDigital />
            </div>

            <WidgetStatsAExample />
            <div style={{
                marginTop: '2rem',
                textAlign: 'right'
            }}>
                <CButton
                    color="danger"
                    onClick={handleLogout}
                    className="px-4"
                >
                    Cerrar Sesión
                </CButton>
            </div>

        </>
    )
}