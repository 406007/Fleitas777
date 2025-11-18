import mysql from 'mysql2/promise';
import { NextResponse } from 'next/server';

const pool = mysql.createPool({
    host: 'localhost',
    user: 'root',
    password: '',
    database: 'datos_proyecto'
});


export async function GET(request: Request) {
    const { searchParams } = new URL(request.url);
    const saleId = searchParams.get('id');

    if (!saleId) {
        return NextResponse.json({ message: 'ID de venta requerido.' }, { status: 400 });
    }

    try {
        const connection = await pool.getConnection();

        // 1. OBTENER CABECERA DE LA VENTA
        const [ventaRows] = await connection.query<mysql.RowDataPacket[]>(
            'SELECT id_venta, total_neto, total_impuesto, total_final, monto_pagado, cambio, fecha_venta FROM ventas WHERE id_venta = ?',
            [saleId]
        );

        if (ventaRows.length === 0) {
            connection.release();
            return NextResponse.json({ message: `Venta ID ${saleId} no encontrada.` }, { status: 404 });
        }

        const saleHeader = ventaRows[0];

        // OBTENER DETALLES Y PRODUCTOS ASOCIADOS
        const [detalleRows] = await connection.query<mysql.RowDataPacket[]>(
            `SELECT 
                dv.id_detalle, 
                dv.cantidad, 
                dv.precio_unitario, 
                dv.subtotal,
                p.Producto, 
                p.Codigo,
                p.id_producto
            FROM detalle_ventas dv
            JOIN producto p ON dv.id_producto = p.id_producto
            WHERE dv.id_venta = ?`,
            [saleId]
        );
        
        connection.release();

        const saleDetails = {
            ...saleHeader,
            items: detalleRows.map(row => ({
                id_detalle: row.id_detalle,
                producto: row.Producto,
                codigo: row.Codigo,
                id_producto: row.id_producto,
                cantidad: row.cantidad,
                precio_unitario: row.precio_unitario,
                subtotal: row.subtotal,
            })),
            // Formatear la fecha para mejor visualización en el frontend
            fecha_venta: new Date(saleHeader.fecha_venta).toLocaleString('es-PY', { 
                year: 'numeric', 
                month: 'long', 
                day: 'numeric', 
                hour: '2-digit', 
                minute: '2-digit' 
            })
        };


        return NextResponse.json(saleDetails, { status: 200 });

    } catch (error) {
        console.error('Error al obtener detalle de venta:', error);
        return NextResponse.json({ message: 'Error interno del servidor al procesar la solicitud.' }, { status: 500 });
    }
}