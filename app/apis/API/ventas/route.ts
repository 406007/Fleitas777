import { NextResponse } from 'next/server';

const db = {
    
    transaction: async (callback: (tx: any) => Promise<any>) => {
        
        const tx = {
            
            query: async (sqlString: string, params: any[]): Promise<{ insertId?: number, rowsAffected?: number, rows?: any[] }> => {
                
                if (sqlString.includes('INSERT INTO Ventas')) {
                
                    return { insertId: Math.floor(Math.random() * 1000) + 100 }; 
                }
                return { rowsAffected: 1 };
            }
        };
        try {
            const result = await callback(tx);
            
            return result;
        } catch (error) {
            
            throw error;
        }
    }
};


interface SaleItem {
    id_producto: number;
    quantity: number;
    precio_unitario: number;
    subtotal: number;
}

interface SaleData {
    saleItems: SaleItem[];
    totalSale: number;
    totalTax: number;
    grandTotal: number;
    amountPaid: number;
    changeDue: number;
  
}


/**
  @param 
 */
export async function POST(request: Request) {
    try {
        const data: SaleData = await request.json();
        const { saleItems, grandTotal, totalTax, totalSale, amountPaid, changeDue } = data;

        if (saleItems.length === 0) {
            return NextResponse.json({ message: 'No hay productos en el carrito.' }, { status: 400 });
        }

        //  INICIO DE LA TRANSACCIÓN DE BASE DE DATOS 
       
        const result = await db.transaction(async (tx) => {
            
            
            const currentDate = new Date().toISOString().slice(0, 19).replace('T', ' ');
            const id_usuario_mock = 1; 
            
            const insertSaleQuery = `
                INSERT INTO Ventas 
                (Fecha, id_usuario, Total_Neto, IVA, Total_Venta, Monto_Pagado, Cambio)
                VALUES (?, ?, ?, ?, ?, ?, ?)
            `;
            const saleParams = [
                currentDate, 
                id_usuario_mock, 
                totalSale, 
                totalTax, 
                grandTotal, 
                amountPaid, 
                changeDue
            ];

            // Ejecuta la inserción de la venta
            const saleResult = await tx.query(insertSaleQuery, saleParams);
            const id_venta = saleResult.insertId;

            if (!id_venta) {
                throw new Error('No se pudo obtener el ID de la venta insertada.');
            }

            for (const item of saleItems) {
                
                // INSERTAR DETALLE DE VENTA
                const insertDetailQuery = `
                    INSERT INTO Detalle_Venta 
                    (id_venta, id_producto, Cantidad, Precio_Unitario, Subtotal)
                    VALUES (?, ?, ?, ?, ?)
                `;
                const detailParams = [
                    id_venta, 
                    item.id_producto, 
                    item.quantity, 
                    item.precio_unitario, 
                    item.subtotal
                ];
                await tx.query(insertDetailQuery, detailParams);

                // ACTUALIZAR STOCK DEL PRODUCTO
                const updateStockQuery = `
                    UPDATE Productos
                    SET Stock = Stock - ?
                    WHERE id_producto = ? AND Stock >= ?
                `;
                const updateStockParams = [item.quantity, item.id_producto, item.quantity];
                const stockResult = await tx.query(updateStockQuery, updateStockParams);

               
                if (stockResult.rowsAffected === 0) {
                    throw new Error(`Stock insuficiente para el producto ID: ${item.id_producto}`);
                }
            }

            return { id_venta };

        });

        return NextResponse.json({ 
            message: 'Venta registrada con éxito', 
            id_venta: result.id_venta 
        }, { status: 201 });

    } catch (error: any) {
        console.error('Error en el proceso de venta:', error);

        // Devolver un error JSON coherente
        return NextResponse.json({ 
            message: error.message || 'Error interno del servidor al procesar la venta.' 
        }, { status: 500 });
    }
}