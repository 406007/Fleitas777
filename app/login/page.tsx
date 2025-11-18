'use client'
{/* Login de la Ferreteria Jullito*/}
import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { CButton, CCard, CCardBody, CCol, CContainer, CForm, CFormInput, CInputGroup, CRow, CInputGroupText } from '@coreui/react';
import CIcon from '@coreui/icons-react';
import { cilLockLocked, cilUser } from '@coreui/icons'; 
import { CImage } from '@coreui/react'

export default function LoginPage() {
    const router = useRouter();
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');

    const handleLogin = (e) => {
        e.preventDefault();
        setError('');
        
        if (username === 'Administrador' && password === '1234') {
            sessionStorage.setItem('isAuthenticated', 'true'); 
            router.push('/proyecto'); 
        } else {
            setError('Usuario o contraseña incorrectos.');
        }
    };

    return (
 <div className="bg-secondary min-vh-100 d-flex flex-row align-items-center">
<CContainer>
<CRow className="justify-content-center">
    <CCol md={6}>
        <CCard className="p-4 border-dark" 
            style={{ 
             backgroundColor: '#F0F075', 
             border: '3px solid black'    
         }}>
            <CCardBody>
            <CForm 
            onSubmit={handleLogin} 
            className="d-flex flex-column align-items-center" 
             >
            <CImage 
            rounded 
            src={'/Imagenes/Images.png'} 
            width={200} 
            height={200}
            className="mb-3" 
     />
{/*Formulario del Login Usuario y Contraseña */}
<p className="text-body-primary"><strong>Inicia sesión</strong> </p>
                                    
 {error && <p style={{ color: 'red' }}>{error}</p>}
                                   
<CInputGroup className="mb-3 w-100"> 
 <CInputGroupText><CIcon icon={cilUser} /></CInputGroupText> 
    <CFormInput placeholder="Usuario" value={username} onChange={(e) => setUsername(e.target.value)} required/>
    </CInputGroup>
         <CInputGroup className="mb-4 w-100">
        <CInputGroupText><CIcon icon={cilLockLocked} /></CInputGroupText>
         <CFormInput type="password" placeholder="Contraseña" value={password} onChange={(e) => setPassword(e.target.value)} required/>
        </CInputGroup>
        <CRow className="w-100 justify-content-center"> 
        <CCol xs={6} className="text-center"> 
        <CButton color="success" type="submit" className="px-4"
      style={{
    fontSize: '1.2rem', 
     fontWeight: 'bold', 
         color: 'white', 
         }}
        >
    Ingresar
</CButton>
 </CCol>
      </CRow>
     </CForm>
 </CCardBody>
  </CCard>
     </CCol>
    </CRow>
    </CContainer>
</div>
    );
}