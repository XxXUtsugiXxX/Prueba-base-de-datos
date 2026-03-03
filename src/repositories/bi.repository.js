import { pool } from '../config/postgres.js';

// 1. Análisis de proveedores: cantidad vendida + valor de inventario
export async function analisisProveedores() {
  const q = `
    SELECT
      pr.id,
      pr.nombre                                           AS proveedor,
      pr.email,
      COUNT(DISTINCT p.id)                                AS total_productos,
      COALESCE(SUM(dt.cantidad), 0)                       AS total_items_vendidos,
      COALESCE(SUM(dt.cantidad * dt.precio_unitario), 0)  AS valor_total_inventario
    FROM brayhan_barrera_bd.proveedores pr
    LEFT JOIN brayhan_barrera_bd.productos p  
    ON p.proveedor_id   = pr.id
    LEFT JOIN brayhan_barrera_bd.detalle_transaccion dt 
    ON dt.producto_id = p.id
    GROUP BY pr.id, pr.nombre, pr.email
    ORDER BY total_items_vendidos DESC
  `;
  const r = await pool.query(q);
  return r.rows;
}

// 2. Historial de compras de un cliente
export async function historialCliente(cliente_id) {
  const q = `
    SELECT
      t.id                  AS transaccion_id,
      t.codigo_transaccion,
      t.fecha,
      p.nombre              AS producto,
      p.sku,
      dt.cantidad,
      dt.precio_unitario,
      dt.total_linea
    FROM brayhan_barrera_bd.transacciones t
    JOIN brayhan_barrera_bd.detalle_transaccion dt 
    ON dt.transaccion_id = t.id
    JOIN brayhan_barrera_bd.productos  p  
    ON p.id = dt.producto_id
    WHERE t.cliente_id = $1::uuid
    ORDER BY t.fecha DESC
  `;
  const r = await pool.query(q, [cliente_id]);
  return r.rows;
}

// 3. Productos más vendidos por categoría (por ingresos)
export async function topProductosPorCategoria(categoria_nombre) {
  const q = `
    SELECT
      p.sku,
      p.nombre                              AS producto,
      c.nombre                              AS categoria,
      COALESCE(SUM(dt.cantidad), 0)         AS unidades_vendidas,
      COALESCE(SUM(dt.total_linea), 0)      AS ingresos
    FROM brayhan_barrera_bd.productos p
    JOIN brayhan_barrera_bd.categorias c 
    ON c.id = p.categoria_id
    LEFT JOIN brayhan_barrera_bd.detalle_transaccion dt 
    ON dt.producto_id = p.id
    WHERE LOWER(c.nombre) = LOWER($1)
    GROUP BY p.id, p.sku, p.nombre, c.nombre
    ORDER BY ingresos DESC
    LIMIT 20
  `;
  const r = await pool.query(q, [categoria_nombre]);
  return r.rows;
}
