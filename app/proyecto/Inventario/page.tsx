'use client'; 

import React, { useState, useEffect } from 'react';
import { CButton, CInputGroup, CFormInput, CTable, CTableHead, CTableRow, CTableHeaderCell, CTableBody, CTableDataCell } from '@coreui/react';
import CIcon from '@coreui/icons-react';
import { cilSearch } from '@coreui/icons';


interface Product {
    id_producto: number; 
    Codigo: string;
    Producto: string;
    Categoria: string;
    Stock: number;
    Precio: string; 
}


const initialNewProductState = {
    Codigo: '', Producto: '', Categoria: '', Stock: 0, Precio: ''
};

export default function InventoryClientPage() {
    // ESTADOS
    const [products, setProducts] = useState<Product[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [searchTerm, setSearchTerm] = useState(''); 
    
    //  Nuevo estado para el producto seleccionado
    const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
    
    //  Estado para manejar los datos del formulario (usado para AÑADIR y EDITAR)
    const [formData, setFormData] = useState<Omit<Product, 'id_producto'> & { id_producto?: number }>(initialNewProductState);
    
    const [isEditing, setIsEditing] = useState(false);

    const fetchProducts = async () => {
        setLoading(true);
        setError(null);
        try {
            const response = await fetch('/api/inventario'); 
            if (!response.ok) {
                const errorData = await response.json(); 
                throw new Error(errorData.message || 'Error al obtener los productos');
            }
            const data: Product[] = await response.json();
            setProducts(data);
        } catch (err: any) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    const handleRowClick = (product: Product) => {
        if (selectedProduct?.id_producto === product.id_producto) {
            setSelectedProduct(null);
        } else {
            setSelectedProduct(product);
        }
        setFormData(initialNewProductState);
        setIsEditing(false);
    };

    const handleSubmitProduct = async () => {
        if (!formData.Codigo || !formData.Producto || !formData.Precio) {
            alert('Rellena los campos obligatorios.');
            return;
        }

        try {
            const method = isEditing ? 'PUT' : 'POST';
            const url = '/api/inventario';

            const response = await fetch(url, {
                method: method,
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData),
            });

            if (!response.ok) {
                const errorData = await response.json();
                throw new Error(errorData.message || `Fallo al ${isEditing ? 'actualizar' : 'agregar'} el producto.`);
            }
            setFormData(initialNewProductState);
            setIsEditing(false);
            setSelectedProduct(null);
            alert(`Producto ${isEditing ? 'actualizado' : 'agregado'} exitosamente!`);
            fetchProducts(); 
        } catch (err: any) {
            alert(`Error: ${err.message}`);
        }
    };
    
    // Eliminar un producto
    const handleDeleteProduct = async () => {
        if (!selectedProduct) {
            alert('Selecciona un producto para eliminar.');
            return;
        }

        if (!window.confirm(`¿Estás seguro de eliminar el producto ${selectedProduct.Producto}?`)) {
            return;
        }

        try {
            const response = await fetch(`/api/inventario?id=${selectedProduct.id_producto}`, {
                method: 'DELETE',
            });

            if (!response.ok) {
                const errorData = await response.json();
                throw new Error(errorData.message || 'Fallo al eliminar el producto.');
            }
            alert('Producto eliminado exitosamente!');
            setSelectedProduct(null);
            fetchProducts();
        } catch (err: any) {
            alert(`Error: ${err.message}`);
        }
    };

    // Funcion editar un producto
    const handleEditClick = () => {
        if (!selectedProduct) {
            alert('Selecciona un producto para editar.');
            return;
        }
        setFormData(selectedProduct); 
        setIsEditing(true);
    };

    useEffect(() => {
        fetchProducts();
    }, []);
    
    const filteredProducts = products.filter(product => {
        return product.Producto.toLowerCase().includes(searchTerm.toLowerCase()) ||
               product.Codigo.toLowerCase().includes(searchTerm.toLowerCase()); 
    });

    if (loading) return <div>Cargando inventario...</div>;
    if (error) return <div>Error al cargar el inventario: {error}</div>;

    // Renderizado del componente
    return (
        <>
            <h2>Inventario</h2>

            {/* BARRA DE BÚSQUEDA Y BOTÓN AGREGAR */}
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
                <CInputGroup style={{ maxWidth: '400px' }}>
                    <CFormInput 
                        placeholder="Buscar Producto..." 
                        value={searchTerm} 
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                    <CButton color="secondary"><CIcon icon={cilSearch} /></CButton>
                </CInputGroup>
                
                {/* Botón de Agregar Producto*/}
                <CButton color="primary" onClick={() => {
                    setFormData(initialNewProductState);
                    setIsEditing(false);
                    setSelectedProduct(null);
                }}>
                    Agregar Producto
                </CButton>
            </div>

            {/* FORMULARIO DE AGREGAR o EDITAR PRODUCTO */}
            <div style={{ padding: '1rem', border: 'none', marginBottom: '2rem' }}>
                <h4>{isEditing ? `Editar Producto #${formData.id_producto}` : 'Agregar Nuevo Producto'}</h4>
                <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
                    <CFormInput 
                        placeholder="Código" 
                        value={formData.Codigo} 
                        onChange={(e) => setFormData({...formData, Codigo: e.target.value})} 
                        style={{ flex: 1 }}
                    />
                    <CFormInput 
                        placeholder="Producto" 
                        value={formData.Producto} 
                        onChange={(e) => setFormData({...formData, Producto: e.target.value})} 
                        style={{ flex: 2 }}
                    />
                    <CFormInput 
                        placeholder="Categoría" 
                        value={formData.Categoria} 
                        onChange={(e) => setFormData({...formData, Categoria: e.target.value})} 
                        style={{ flex: 1 }}
                    />
                    <CFormInput 
                        type="number" 
                        placeholder="Stock" 
                        value={formData.Stock.toString()} 
                        onChange={(e) => setFormData({...formData, Stock: parseInt(e.target.value) || 0})} 
                        style={{ flex: 1 }}
                    />
                    <CFormInput 
                        placeholder="Precio Gs" 
                        value={formData.Precio} 
                        onChange={(e) => setFormData({...formData, Precio: e.target.value})} 
                        style={{ flex: 1 }}
                    />
                </div>
                {/* El botón ahora maneja tanto Agregar (POST) como Actualizar */}
                <CButton 
                    color={isEditing ? 'warning' : 'success'} 
                    onClick={handleSubmitProduct} 
                    style={{ marginTop: '10px' }}
                >
                    {isEditing ? 'Confirmar Actualización' : 'Confirmar Producto'}
                </CButton>
                {/* Botón para cancelar la edición */}
                {isEditing && (
                    <CButton 
                        color="secondary" 
                        onClick={() => {
                            setFormData(initialNewProductState);
                            setIsEditing(false);
                        }} 
                        style={{ marginTop: '10px', marginLeft: '10px' }}
                    >
                        Cancelar Edición
                    </CButton>
                )}
            </div>


            {/* TABLA DE PRODUCTOS */}
            <CTable striped hover>
                <CTableHead>
                    <CTableRow>
                        <CTableHeaderCell>Código</CTableHeaderCell>
                        <CTableHeaderCell>Producto</CTableHeaderCell>
                        <CTableHeaderCell>Categoría</CTableHeaderCell>
                        <CTableHeaderCell>Stock</CTableHeaderCell>
                        <CTableHeaderCell>Precio</CTableHeaderCell>
        
                    </CTableRow>
                </CTableHead>
                <CTableBody>
                    {filteredProducts.map((product) => (
                        <CTableRow 
                            key={product.id_producto} 
                            onClick={() => handleRowClick(product)} 
                            style={{ 
                                cursor: 'pointer', 
                                backgroundColor: selectedProduct?.id_producto === product.id_producto ? '#ffe0b2' : '' 
                            }}
                        >
                            <CTableDataCell>{product.Codigo}</CTableDataCell>
                            <CTableDataCell>{product.Producto}</CTableDataCell>
                            <CTableDataCell>{product.Categoria}</CTableDataCell>
                            <CTableDataCell>{product.Stock}</CTableDataCell>
                            <CTableDataCell>{product.Precio}</CTableDataCell>
                        </CTableRow>
                    ))}
                </CTableBody>
            </CTable>
            
            <div style={{ display: 'flex', gap: '15px', marginTop: '20px' }}>
                <CButton 
                    color="warning" 
                    onClick={handleEditClick}
                    disabled={!selectedProduct || isEditing}
                >
                    Editar
                </CButton>
                
                <CButton 
                    color="success" 
                    onClick={handleSubmitProduct}
                    disabled={!isEditing} 
                >
                    Actualizar
                </CButton>
                
                <CButton 
                    color="danger" 
                    onClick={handleDeleteProduct}
                    disabled={!selectedProduct || isEditing} 
                >
                    Eliminar
                </CButton>
            </div>
            {/* Muestra el producto seleccionado */}
            <p style={{ marginTop: '10px' }}>
                Producto seleccionado: **{selectedProduct ? selectedProduct.Producto : 'Ninguno'}**
            </p>
        </>
    );
}