import { pool } from '../config/postgres.js';

export function httpError(statusCode, publicMessage) {
  const err = new Error(publicMessage);
  err.statusCode = statusCode;
  err.publicMessage = publicMessage;
  return err;
}

export async function insertProducto({ sku, nombre, categoria_id, proveedor_id }) {
  const q = `
    INSERT INTO brayhan_barrera_bd.productos (sku, nombre, categoria_id, proveedor_id)
    VALUES ($1, $2, $3::uuid, $4::uuid)
    RETURNING id, sku, nombre, categoria_id, proveedor_id
  `;
  const r = await pool.query(q, [sku, nombre, categoria_id, proveedor_id]);
  return r.rows[0];
}

export async function listarProductos() {
  const q = `
    SELECT p.id, p.sku, p.nombre,
           c.id   AS categoria_id,   c.nombre AS categoria_nombre,
           pr.id  AS proveedor_id,   pr.nombre AS proveedor_nombre
    FROM brayhan_barrera_bd.productos p
    JOIN brayhan_barrera_bd.categorias  c  ON c.id  = p.categoria_id
    JOIN brayhan_barrera_bd.proveedores pr ON pr.id = p.proveedor_id
    ORDER BY p.nombre ASC
    LIMIT 500
  `;
  const r = await pool.query(q);
  return r.rows;
}

export async function obtenerProductoPorId(id) {
  const q = `
    SELECT p.id, p.sku, p.nombre,
           c.id   AS categoria_id,   c.nombre AS categoria_nombre,
           pr.id  AS proveedor_id,   pr.nombre AS proveedor_nombre
    FROM brayhan_barrera_bd.productos p
    JOIN brayhan_barrera_bd.categorias  c  ON c.id  = p.categoria_id
    JOIN brayhan_barrera_bd.proveedores pr ON pr.id = p.proveedor_id
    WHERE p.id = $1::uuid
  `;
  const r = await pool.query(q, [id]);
  return r.rows[0] || null;
}

export async function obtenerProductoPorSku(sku) {
  const q = `SELECT id, sku, nombre, categoria_id, proveedor_id FROM brayhan_barrera_bd.productos WHERE sku = $1`;
  const r = await pool.query(q, [sku]);
  return r.rows[0] || null;
}

export async function actualizarProducto(id, { sku, nombre, categoria_id, proveedor_id }) {
  const q = `
    UPDATE brayhan_barrera_bd.productos
    SET sku = $2, nombre = $3,
        categoria_id = $4::uuid, proveedor_id = $5::uuid
    WHERE id = $1::uuid
    RETURNING id, sku, nombre, categoria_id, proveedor_id
  `;
  const r = await pool.query(q, [id, sku, nombre, categoria_id, proveedor_id]);
  return r.rows[0] || null;
}

export async function eliminarProducto(id) {
  const q = `
    DELETE FROM brayhan_barrera_bd.productos WHERE id = $1::uuid
    RETURNING id, sku, nombre, categoria_id, proveedor_id
  `;
  const r = await pool.query(q, [id]);
  return r.rows[0] || null;
}

export async function existeCategoria(id) {
  const r = await pool.query(`SELECT 1 FROM brayhan_barrera_bd.categorias WHERE id = $1::uuid`, [id]);
  return r.rowCount > 0;
}

export async function existeProveedor(id) {
  const r = await pool.query(`SELECT 1 FROM brayhan_barrera_bd.proveedores WHERE id = $1::uuid`, [id]);
  return r.rowCount > 0;
}


