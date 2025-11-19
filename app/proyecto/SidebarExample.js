'use client'
import React from 'react'
import '@coreui/coreui/dist/css/coreui.min.css'
import {
  CBadge,
  CSidebar,
  CSidebarBrand,
  CSidebarHeader,
  CSidebarNav,
  CSidebarToggler,
  CNavGroup,
  CNavItem,
  CNavTitle,
} from '@coreui/react'

import CIcon from '@coreui/icons-react'
import { cilHome, cilClipboard, cilSettings, cilTask, cilUser} from '@coreui/icons'
import { CImage } from '@coreui/react'
export const SidebarExample = () => {
  return (
    <CSidebar style={{backgroundColor: '#d4b996'}}>
      <CSidebarHeader className="border-bottom">
      <CImage rounded src="/Imagenes/images.png" width={150} height={150} align="center"/> 
      </CSidebarHeader>

      <CSidebarNav> 
        
        {/* Inicio*/}
        <CNavItem href="/proyecto/" className="w-100"> 
          
          <div className="d-flex flex-column align-items-center justify-content-center border-bottom py-5 w-100"> 
            <CIcon icon={cilHome} size="xl" />
            <div className="text-center">Inicio</div> 
          </div>
        </CNavItem>
        
        {/* Inventario*/}
        <CNavItem href="/proyecto/Inventario" className="w-100">
          <div className="d-flex flex-column align-items-center justify-content-center border-bottom py-5 w-100">
            <CIcon icon={cilClipboard} size="xl" />
            <div className="text-center">Inventario</div>
          </div>
        </CNavItem>
        
        {/* Ventas */}
        <CNavItem href="/proyecto/ventas" className="w-100">
          <div className="d-flex flex-column align-items-center justify-content-center border-bottom py-4 w-100" >
            <CIcon icon={cilTask} size="xl" />
            <div className="text-center">Ventas</div>
          </div>

        </CNavItem>

      </CSidebarNav>
      <CSidebarHeader className="border-top">
      
      </CSidebarHeader>
    </CSidebar>
  )
} 

export default SidebarExample