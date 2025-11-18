'use client'; 
import React, { useState, useEffect } from 'react';

const RelojDigital = () => {
  const [fechaHora, setFechaHora] = useState(new Date());

  useEffect(() => {
    
    const timerID = setInterval(() => {
      setFechaHora(new Date());
    }, 1000);

   
    return () => {
      clearInterval(timerID);
    };
  }, []); 

  const opcionesFecha = { 
    weekday: 'long', 
    year: 'numeric', 
    month: 'long', 
    day: 'numeric' 
  };
  
  const opcionesHora = { 
    hour: '2-digit', 
    minute: '2-digit', 
    second: '2-digit', 
    hour12: true 
  };

  const fechaFormateada = fechaHora.toLocaleDateString('es-ES', opcionesFecha);
  const horaFormateada = fechaHora.toLocaleTimeString('es-ES', opcionesHora);

  return (
    <div style={{ padding: '4px 7px', borderRadius: '6px', textAlign: 'right', backgroundColor: 'transparent', border: 'none' }}>
    <p style={{ margin: 0, fontSize: '0.8em', color: '#fff' }}>{fechaFormateada}</p>
    <h2 style={{ margin: '0', fontSize: '1.5em', color: '#fff' }}>{horaFormateada}</h2>
  </div>
  );
};

export default RelojDigital;