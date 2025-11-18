import { query } from '../../../lib/BaseDatos.js';
import { NextResponse } from 'next/server';

// --- FUNCIÓN DE BÚSQUEDA (GET) ---
// La búsqueda se realiza por query parameter "q" (query)
export async function GET(request: Request) {
    try {
        const url = new URL(request.url);
        const searchTerm = url.searchParams.get('q')?.toLowerCase() || '';

        let sql = 'SELECT id_producto, Codigo, Producto, Precio, Stock FROM producto';
        let params: string[] = [];
        
        // Si hay un término de búsqueda, filtramos por Código o Producto
        if (searchTerm) {
            sql += ' WHERE Codigo LIKE ? OR Producto LIKE ?';
            // Agregamos % para buscar coincidencias parciales
            const likeTerm = `%${searchTerm}%`; 
            params = [likeTerm, likeTerm];
        }
        
        const products = await query(sql, params); 
        
        return NextResponse.json(products);
        
    } catch (error: any) {
        console.error('Error en GET /api/APÍ/productos:', error);
        return NextResponse.json({ message: 'Error interno del servidor al obtener datos de productos.' }, { status: 500 });
    }
}