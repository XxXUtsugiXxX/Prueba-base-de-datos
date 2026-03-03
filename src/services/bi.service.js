import {
  analisisProveedores,
  historialCliente,
  topProductosPorCategoria,
} from '../repositories/bi.repository.js';

export async function getAnalisisProveedores() {
  return analisisProveedores();
}

export async function getHistorialCliente(cliente_id) {
  if (!cliente_id) {
    const err = new Error('cliente_id es requerido');
    err.statusCode = 400;
    throw err;
  }
  return historialCliente(cliente_id);
}

export async function getTopProductos(categoria) {
  if (!categoria) {
    const err = new Error('El query param "categoria" es requerido');
    err.statusCode = 400;
    throw err;
  }
  return topProductosPorCategoria(categoria);
}
