import { query } from '../../lib/BaseDatos.js';
import { NextResponse } from 'next/server';
export async function GET(request: Request) {
  try {
    const products = await query('SELECT * FROM producto ORDER BY id_producto DESC'); 
    
    return NextResponse.json(products);
    
  } catch (error: any) {
    console.error('Error en GET /api/inventario:', error);
    return NextResponse.json({ message: 'Error interno del servidor al obtener datos.' }, { status: 500 });
  }
}


export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { Codigo, Producto, Categoria, Stock, Precio } = body;
    
    if (!Codigo || !Producto || !Precio) {
      return NextResponse.json({ message: 'Faltan campos obligatorios (Código, Producto, Precio).' }, { status: 400 });
    }

    const result: any = await query(
      'INSERT INTO producto (Codigo, Producto, Categoria, Stock, Precio) VALUES (?, ?, ?, ?, ?)',
      [Codigo, Producto, Categoria, Stock, Precio]
    );

    return NextResponse.json({ 
      message: 'Producto agregado exitosamente', 
      id: result.insertId 
    }, { status: 201 });
    
  } catch (error: any) {
    console.error('Error en POST /api/inventario:', error);
    return NextResponse.json({ message: 'Error interno del servidor al agregar producto.' }, { status: 500 });
  }
}
export async function PUT(request: Request) {
    try {
        const body = await request.json();
        // el ID del producto y los campos a actualizar
        const { id_producto, Codigo, Producto, Categoria, Stock, Precio } = body; 

        if (!id_producto || !Codigo || !Producto || !Precio) {
            return NextResponse.json({ message: 'Faltan campos obligatorios para la actualización (ID, Código, Producto, Precio).' }, { status: 400 });
        }

        const result: any = await query(
            'UPDATE producto SET Codigo = ?, Producto = ?, Categoria = ?, Stock = ?, Precio = ? WHERE id_producto = ?',
            [Codigo, Producto, Categoria, Stock, Precio, id_producto]
        );

        if (result.affectedRows === 0) {
            return NextResponse.json({ message: 'Producto no encontrado o sin cambios.' }, { status: 404 });
        }

        return NextResponse.json({ message: 'Producto actualizado exitosamente.', id_producto });

    } catch (error: any) {
        console.error('Error en PUT /api/inventario:', error);
        return NextResponse.json({ message: 'Error interno del servidor al actualizar el producto.' }, { status: 500 });
    }
}

// FUNCIÓN DE ELIMINACIÓN (DELETE) 
export async function DELETE(request: Request) {
    try {
        const url = new URL(request.url);
        const id_producto = url.searchParams.get('id');

        if (!id_producto) {
            return NextResponse.json({ message: 'Falta el ID del producto para eliminar.' }, { status: 400 });
        }

        const result: any = await query(
            'DELETE FROM producto WHERE id_producto = ?',
            [id_producto]
        );
        
        if (result.affectedRows === 0) {
            return NextResponse.json({ message: 'Producto no encontrado.' }, { status: 404 });
        }

        return NextResponse.json({ message: 'Producto eliminado exitosamente.', id_producto });

    } catch (error: any) {
        console.error('Error en DELETE /api/inventario:', error);
        return NextResponse.json({ message: 'Error interno del servidor al eliminar el producto.' }, { status: 500 });
    }
}