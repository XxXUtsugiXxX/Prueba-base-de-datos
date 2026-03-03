import {
  insertProducto,
  listarProductos,
  obtenerProductoPorId,
  obtenerProductoPorSku,
  actualizarProducto,
  eliminarProducto,
  existeCategoria,
  existeProveedor,
  httpError,
} from '../repositories/productos.repository.js';

async function validarProducto({ sku, nombre, categoria_id, proveedor_id }) {
  if (!sku || !nombre || !categoria_id || !proveedor_id)
    throw httpError(400, 'Faltan campos requeridos: sku, nombre, categoria_id, proveedor_id');

  if (!(await existeCategoria(categoria_id)))
    throw httpError(404, 'Categoría no encontrada');

  if (!(await existeProveedor(proveedor_id)))
    throw httpError(404, 'Proveedor no encontrado');
}

export async function crearProducto(data) {
  await validarProducto(data);
  const existente = await obtenerProductoPorSku(data.sku);
  if (existente) throw httpError(400, 'Ya existe un producto con ese SKU');
  return insertProducto(data);
}

export async function obtenerProductos() {
  return listarProductos();
}

export async function obtenerProducto(id) {
  const producto = await obtenerProductoPorId(id);
  if (!producto) throw httpError(404, 'Producto no encontrado');
  return producto;
}

export async function editarProducto(id, data) {
  await validarProducto(data);
  const actualizado = await actualizarProducto(id, data);
  if (!actualizado) throw httpError(404, 'Producto no encontrado');
  return actualizado;
}

export async function borrarProducto(id) {
  const borrado = await eliminarProducto(id);
  if (!borrado) throw httpError(404, 'Producto no encontrado');
  return borrado;
}
