import { CCol, CRow, CWidgetStatsB } from '@coreui/react'
import CIcon from '@coreui/icons-react'
import { cilTask } from '@coreui/icons'
import { cilClipboard } from '@coreui/icons'
import { cilPin } from '@coreui/icons'
import {cilFeaturedPlaylist } from '@coreui/icons'
import { cilTruck } from '@coreui/icons'
import { cilNotes} from '@coreui/icons'

import { cilDollar} from '@coreui/icons'
import { cilChartLine} from '@coreui/icons'
export const WidgetStatsBExample = () => {
  return (
    <CRow>
      {/*Primer Widget: ProductOS en Stock*/}
      <CCol sm={6} lg={4}>
      <div
        className="p-3 mb-3 shadow-sm d-flex align-items-center justify-content-between"
        style={{
          background: 'linear-gradient(to bottom, #A7D129, #61892F)',
          color: 'white',
          borderRadius: '10px',
          
        }}
      >
        <div style={{ flex: 1 }}>
          <CWidgetStatsB
            className="mb-0"
            style={{
              background: 'transparent',
              color: 'white',
              border: 'none',
            }}
            progress={{ value: 90, color: 'dark' }}
            title="400 Productos"
            value="Productos en Stock"
          />
        </div>
        <CIcon icon={cilClipboard} height={48} />
      </div>
    </CCol>

      {/* Segundo Widget: Total de Ventas */}
      <CCol sm={6} lg={4}>
      <div
        className="p-3 mb-3 d-flex align-items-center justify-content-between"
        style={{
          background: 'linear-gradient(to bottom, rgb(68, 166, 245), rgb(27, 72, 117))',
          color: 'white',
          borderRadius: '10px',
        }}
      >
        <div style={{ flex: 1 }}>
          <CWidgetStatsB
            className="mb-0"
            style={{
              background: 'transparent',
              color: 'white',
              border: 'none',
            }}
            progress={{ value: 50, color: 'dark' }}
            title="50 Ventas Realizadas"
            value="Total de Ventas"
          />
        </div>
        <CIcon icon={cilTask} height={48} />
      </div>
    </CCol>

      {/* Tercer Widget : Stock Bajo Critico*/}
      <CCol sm={6} lg={4}>
  <div
    className="p-3 mb-3 d-flex align-items-center justify-content-between"
    style={{
      background: 'linear-gradient(to bottom, #FF7676, #A30000)',
      color: 'white',
      borderRadius: '10px',
    }}
  >
    <div style={{ 
      flex: 1,
      background: 'transparent',
      color: 'white',
    }}>
      <CWidgetStatsB
        className="mb-0"
        style={{ background: 'transparent', color: 'white' }}
        progress={{ value: 30, color: 'dark' }}
        title="40 Productos"
        value="Stock Bajo Crítico"
      />
    </div>
    <CIcon icon={cilPin} height={48} />
  </div>
</CCol>
      {/* Cuarto Widget: Ordenes pendientes*/}
      <CCol sm={6} lg={4}>
        <div
          className="p-3 mb-3 d-flex align-items-center justify-content-between"
          style={{
            background: 'linear-gradient(to bottom, #ADD8E6, #1E90FF)',
            color: 'white',
            borderRadius: '10px',
            border: 'none',
            boxShadow: 'none',
          }}
        >
          <div style={{ flex: 1 }}>
            <CWidgetStatsB
              className="mb-0"
              style={{ background: 'transparent', color: 'white' }}
              progress={{ value: 30, color: 'dark' }}
              title="30 Ordenes"
              value="Ordenes Pendientes"
            />
          </div>
          <CIcon icon={ cilNotes} height={48} />
        </div>
      </CCol>

      {/* Quinto Widget: Tasa de Conversión*/}
      <CCol sm={6} lg={4}>
        <div
          className="p-3 mb-3 d-flex align-items-center justify-content-between"
          style={{
            background: 'linear-gradient(to bottom,rgb(241, 134, 40), rgb(227, 67, 19))',
            color: 'white',
            borderRadius: '10px',
            border: 'none',
           
          }}
        >
          <div style={{ flex: 1 }}>
            <CWidgetStatsB
              className="mb-0"
              style={{ 
                background: 'transparent',
                 color: 'white' 
                }}
              progress={{ value: 50, color: 'dark' }}
              title="50% de Ventas"
              value="Tasa de Conversion"
            />
          </div>
          <CIcon icon={cilChartLine} height={48} />
        </div>
      </CCol>

      {/* Sexto Widget: Valor del Inventario Total */}
      <CCol sm={6} lg={4}>
        <div
          className="p-3 mb-3 d-flex align-items-center justify-content-between"
          style={{
            background: 'linear-gradient(to bottom, rgb(246, 124, 9), rgb(167, 135, 33))',
            color: 'white',
            borderRadius: '10px',
            border: 'none',
            boxShadow: 'none',
          }}
        >
          <div style={{ flex: 1 }}>
            <CWidgetStatsB
              className="mb-0"
              style={{ background: 'transparent', color: 'white' }}
              progress={{ value: 100, color: 'dark' }}
              title="130.000 $"
              value="Valor Inventario Total"
            />
          </div>
          <CIcon icon={cilDollar} height={48} />
        </div>
      </CCol>
      {/*Septimo Widget: Proveedores */}
      <CCol sm={6} lg={4}>
        <div
          className="p-3 mb-3 d-flex align-items-center justify-content-between"
          style={{
            background: 'linear-gradient(to bottom, rgb(32, 229, 52), rgb(42, 89, 27))',
            color: 'white',
            borderRadius: '10px',
            border: 'none',
            boxShadow: 'none',
          }}
        >
          <div style={{ flex: 1 }}>
            <CWidgetStatsB
              className="mb-0"
              style={{ background: 'transparent', color: 'white' }}
              progress={{ value: 40, color: 'dark' }}
              title="12 Activos"
              value="Proveedores"
            />
          </div>
          <CIcon icon={cilTruck} height={48} />
        </div>
      </CCol>
      {/*Octavo Widget: Facturas*/}
      <CCol sm={6} lg={4}>
        <div
          className="p-3 mb-3 d-flex align-items-center justify-content-between"
          style={{
            background: 'linear-gradient(to bottom, rgb(167, 183, 187), rgb(61, 66, 72))',
            color: 'white',
            borderRadius: '10px',
            border: 'none',
            boxShadow: 'none',
          }}
        >
          <div style={{ flex: 1 }}>
            <CWidgetStatsB
              className="mb-0"
              style={{ background: 'transparent', color: 'white' }}
              progress={{ value: 20, color: 'dark' }}
              title="20 Realizadas"
              value="Facturas"
            />
          </div>
          <CIcon icon={cilFeaturedPlaylist} height={48} />
        </div>
      </CCol>
</CRow>


  )
}

export default WidgetStatsBExample