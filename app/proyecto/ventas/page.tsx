'use client';

import React, { useState, useEffect, useMemo } from 'react';
import { CButton, CCard, CCardBody, CCardHeader, CCol, CFormInput, CInputGroup, CRow, CTable, CTableBody, CTableDataCell, CTableHead, CTableHeaderCell, CTableRow } from '@coreui/react';
import CIcon from '@coreui/icons-react';
import { cilSearch, cilCart, cilMinus, cilPlus } from '@coreui/icons';


interface Product {
    id_producto: number;
    Codigo: string;
    Producto: string;
    Precio: string; 
    Stock: number;
}


interface SaleItem extends Product {
    quantity: number;
    subtotal: number;
}

const getPriceValue = (priceString: string): number => {
    if (!priceString) return 0;
   
    const cleanedString = priceString.replace(/\./g, '').replace(/,/g, '.');
    return Math.round(parseFloat(cleanedString) || 0);
}

  @param 
const formatGuarani = (value: number) => {
   
    return new Intl.NumberFormat('es-PY', { 
        style: 'decimal', 
        minimumFractionDigits: 0, 
        maximumFractionDigits: 0 
    }).format(Math.round(value));
};


export default function SalesClientPage() {
   
    const [searchTerm, setSearchTerm] = useState('');
    const [searchResults, setSearchResults] = useState<Product[]>([]);
    const [saleItems, setSaleItems] = useState<SaleItem[]>([]);
    const [amountPaid, setAmountPaid] = useState<number>(0); 
    const [amountPaidDisplay, setAmountPaidDisplay] = useState<string>(''); 
    const [loading, setLoading] = useState(false);

    
    useEffect(() => {
        const delaySearch = setTimeout(() => {
            if (searchTerm.length > 2 || searchTerm.length === 0) {
                fetchSearchResults(searchTerm);
            }
        }, 300);
        return () => clearTimeout(delaySearch);
    }, [searchTerm]);

    const fetchSearchResults = async (query: string) => {
        setLoading(true);
        try {
            const response = await fetch(`/ap/API/productos?q=${query}`);
            if (!response.ok) {
                throw new Error('Error al buscar productos');
            }
            const data: Product[] = await response.json();
            setSearchResults(data);
        } catch (error) {
            console.error('Fallo la búsqueda:', error);
            setSearchResults([]);
        } finally {
            setLoading(false);
        }
    };

    
    const handleAmountPaidChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        let rawValue = e.target.value.replace(/[^0-9]/g, ''); 
        let numValue = parseInt(rawValue) || 0;
        
        setAmountPaid(numValue);
        
    
        if (rawValue) {
            setAmountPaidDisplay(formatGuarani(numValue));
        } else {
            setAmountPaidDisplay('');
        }
    };

    const handleAddToCart = (product: Product) => {
        if (product.Stock < 1) {
            alert(`El producto ${product.Producto} no tiene stock disponible.`);
            return;
        }
        const price = getPriceValue(product.Precio);
        setSaleItems(prevItems => {
            const existingItem = prevItems.find(item => item.id_producto === product.id_producto);
            if (existingItem) {
                if (existingItem.quantity + 1 > product.Stock) {
                    alert('Stock insuficiente.');
                    return prevItems;
                }
                return prevItems.map(item =>
                    item.id_producto === product.id_producto
                        ? { ...item, quantity: item.quantity + 1, subtotal: (item.quantity + 1) * price }
                        : item
                );
            } else {
                return [
                    ...prevItems,
                    { ...product, quantity: 1, subtotal: price }
                ];
            }
        });
    };
    
    const handleRemoveOne = (id_producto: number) => {
        const item = saleItems.find(i => i.id_producto === id_producto);
        if (!item) return;
        const price = getPriceValue(item.Precio); 

        setSaleItems(prevItems => {
            if (item.quantity > 1) {
                return prevItems.map(i => 
                    i.id_producto === id_producto 
                        ? { ...i, quantity: i.quantity - 1, subtotal: (i.quantity - 1) * price } 
                        : i
                );
            } else {
                return prevItems.filter(i => i.id_producto !== id_producto);
            }
        });
    }

   
    const { totalSale, totalTax, grandTotal, changeDue } = useMemo(() => {
        const subtotal = saleItems.reduce((sum, item) => sum + item.subtotal, 0);
        
        const taxRate = 0.10; 
        const totalTax = subtotal * taxRate;
        const grandTotal = subtotal + totalTax;
        
        const changeDue = amountPaid > grandTotal ? amountPaid - grandTotal : 0;

        return {
            totalSale: subtotal,
            totalTax: totalTax,
            grandTotal: grandTotal,
            changeDue: changeDue
        };
    }, [saleItems, amountPaid]);

    
    const handleFinalizeSale = async () => {
        if (saleItems.length === 0) {
            alert('Añade productos para finalizar la venta.');
            return;
        }
        if (amountPaid < grandTotal) {
            alert('El monto pagado es menor al total.');
            return;
        }
        
        setLoading(true);

        try {
            const saleData = {
                saleItems: saleItems.map(item => ({
                    id_producto: item.id_producto,
                    quantity: item.quantity,
                    precio_unitario: getPriceValue(item.Precio), 
                    subtotal: item.subtotal,
                })),
                totalSale: totalSale,
                totalTax: totalTax,
                grandTotal: grandTotal,
                amountPaid: amountPaid,
                changeDue: changeDue,
            };

            const response = await fetch('/apis/API/ventas', { 
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(saleData),
            });

            if (!response.ok) {
                const errorData = await response.json();
                throw new Error(errorData.message || 'Error desconocido al finalizar la venta.');
            }

            alert(` Venta registrada! Total: Gs. ${formatGuarani(grandTotal)}. Cambio: Gs. ${formatGuarani(changeDue)}.`);
            
       
            setSaleItems([]); 
            setAmountPaid(0); 
            setAmountPaidDisplay(''); 
            setSearchTerm(''); 
            
            fetchSearchResults(''); 
            
        } catch (error: any) {
            alert(` Error al registrar la venta: ${error.message}`);
        } finally {
            setLoading(false); 
        }
    };

    return (
        <CRow>
           {/* Columna Izquierda: Búsqueda y Resultados */}
         <CCol lg={6}>
             <CCard className="mb-4">
                   <CCardHeader>
             <CIcon icon={cilSearch} className="me-2" /> Búsqueda de Productos
             </CCardHeader>
            <CCardBody>
            <CInputGroup className="mb-3">
                 <CFormInput 
                  placeholder="Buscar por Código o Nombre"
                 value={searchTerm}
                 onChange={(e) => setSearchTerm(e.target.value)}
                 />
                <CButton color="primary" disabled={loading}>
                 {loading ? 'Buscando...' : 'Buscar'}
                </CButton>
                 </CInputGroup>

             {/* Tabla de Resultados de Búsqueda */}
            <CTable striped hover responsive>
            <CTableHead>
            <CTableRow>
             <CTableHeaderCell>Código</CTableHeaderCell>
             <CTableHeaderCell>Producto</CTableHeaderCell>
             <CTableHeaderCell>Precio</CTableHeaderCell>
            <CTableHeaderCell>Stock</CTableHeaderCell>
            <CTableHeaderCell>Añadir</CTableHeaderCell>
            </CTableRow>
            </CTableHead>
            <CTableBody>
            {searchResults.map(product => (
            <CTableRow key={product.id_producto}>
            <CTableDataCell>{product.Codigo}</CTableDataCell>
             <CTableDataCell>{product.Producto}</CTableDataCell>
            <CTableDataCell>Gs. {product.Precio}</CTableDataCell>
             <CTableDataCell>{product.Stock}</CTableDataCell>
             <CTableDataCell>
            <CButton 
             color="success" 
             size="sm" 
             onClick={() => handleAddToCart(product)}
             disabled={product.Stock < 1}
             >
             <CIcon icon={cilPlus} />
             </CButton>
            </CTableDataCell>
            </CTableRow>
         ))}
     {searchResults.length === 0 && !loading && (
    <CTableRow><CTableDataCell colSpan={5} className="text-center">No se encontraron productos.</CTableDataCell></CTableRow>
     )}
    </CTableBody>
    </CTable>
    </CCardBody>
     </CCard>
    </CCol>

    {/* Columna Derecha: Detalle de Venta y Totales */}
            <CCol lg={6}>
                <CCard>
                    <CCardHeader>
                        <CIcon icon={cilCart} className="me-2" /> Detalle de Venta
                    </CCardHeader>
                    <CCardBody>
                        {/* Tabla de Artículos en Venta */}
                        <CTable bordered className="mb-4">
                            <CTableHead>
                                <CTableRow color="info">
                                    <CTableHeaderCell>Producto</CTableHeaderCell>
                                    <CTableHeaderCell className="text-center">Cant.</CTableHeaderCell>
                                    <CTableHeaderCell className="text-end">Precio U.</CTableHeaderCell>
                                    <CTableHeaderCell className="text-end">Subtotal</CTableHeaderCell>
                                </CTableRow>
                            </CTableHead>
                            <CTableBody>
                                {saleItems.map(item => (
                                    <CTableRow key={item.id_producto}>
                                        <CTableDataCell>
                                            <CButton 
                                                color="danger" 
                                                size="sm" 
                                                className="me-2"
                                                onClick={() => handleRemoveOne(item.id_producto)}
                                            >
                                                <CIcon icon={cilMinus} />
                                            </CButton>
                                            {item.Producto}
                                        </CTableDataCell>
                                        <CTableDataCell className="text-center">{item.quantity}</CTableDataCell>
                                        <CTableDataCell className="text-end">Gs. {formatGuarani(getPriceValue(item.Precio))}</CTableDataCell>
                                        <CTableDataCell className="text-end">Gs. {formatGuarani(item.subtotal)}</CTableDataCell>
                                    </CTableRow>
                                ))}
                                {saleItems.length === 0 && (
                                       <CTableRow><CTableDataCell colSpan={4} className="text-center">Añada productos a la venta</CTableDataCell></CTableRow>
                                )}
                            </CTableBody>
                        </CTable>

                        {/* Total*/}
                        <div className="text-end">
                            <p>Subtotal: Gs. {formatGuarani(totalSale)}</p>
                            <p>IVA (10%): Gs. {formatGuarani(totalTax)}**</p>
                            <h4 className="fw-bold">Total a Pagar: Gs. {formatGuarani(grandTotal)}</h4>
                            
                            <hr />

                            {/* Monto Pagado*/}
                            <CInputGroup className="mb-3">
                                <CFormInput
                                    type="text" 
                                    placeholder="Monto Pagado por el Cliente (Gs.)"
                                    value={amountPaidDisplay} 
                                    onChange={handleAmountPaidChange} 
                                    inputMode="numeric" 
                                />
                            </CInputGroup>
                            
                            <h4 className={`fw-bold ${changeDue > 0 ? 'text-success' : 'text-secondary'}`}>
                                Cambio: Gs. {formatGuarani(changeDue)}
                            </h4>

                            <CButton 
                                color="success" 
                                size="lg" 
                                className="w-100 mt-3"
                                onClick={handleFinalizeSale}
                                disabled={saleItems.length === 0 || amountPaid < grandTotal || loading}
                            >
                                {loading ? 'Procesando Venta...' : 'Finalizar Venta'}
                            </CButton>
                        </div>
                    </CCardBody>
                </CCard>
            </CCol>
        </CRow>
    );
}