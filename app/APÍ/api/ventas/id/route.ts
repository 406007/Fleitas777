import { query } from '../../../../lib/BaseDatos.js'; 
import { NextResponse } from 'next/server';

export async function GET(request: Request, { params }: { params: { id: string } }) {
    const saleId = params.id; 

    if (!saleId) {
        return NextResponse.json({ message: 'ID de venta es requerido' }, { status: 400 });
    }

    try {
      
        const headerSql = 'SELECT id_venta, fecha, total, iva FROM ventas WHERE id_venta = ?';
        const headerResult: any = await query(headerSql, [saleId]);

        if (headerResult.length === 0) {
            return NextResponse.json({ message: 'Venta no encontrada' }, { status: 404 });
        }
        const saleHeader = headerResult[0];


        const itemsSql = `
            SELECT 
                d.cantidad, 
                d.precio_unitario, 
                d.subtotal, 
                p.Producto 
            FROM detalles d
            JOIN producto p ON d.id_producto = p.id_producto
            WHERE d.id_venta = ?
        `;
    
        const items = await query(itemsSql, [saleId]);
        
        
        const saleDetail = {
            ...saleHeader,
            items: items,
            
            total: parseFloat(saleHeader.total || 0),
            iva: parseFloat(saleHeader.iva || 0),
        };

        return NextResponse.json(saleDetail);

    } catch (error: any) {
        console.error(`Error al obtener detalle de venta ${saleId}:`, error);
        return NextResponse.json({ message: 'Error al obtener detalle de la venta', details: error.message }, { status: 500 });
    }
}