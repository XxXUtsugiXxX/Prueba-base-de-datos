import {
  getAnalisisProveedores,
  getHistorialCliente,
  getTopProductos,
} from '../services/bi.service.js';

export async function analisisProveedores(req, res, next) {
  try {
    const data = await getAnalisisProveedores();
    res.status(200).json({ ok: true, data });
  } catch (err) { next(err); }
}

export async function historialCliente(req, res, next) {
  try {
    const data = await getHistorialCliente(req.params.cliente_id);
    res.status(200).json({ ok: true, data });
  } catch (err) { next(err); }
}

export async function topProductos(req, res, next) {
  try {
    const data = await getTopProductos(req.query.categoria);
    res.status(200).json({ ok: true, data });
  } catch (err) { next(err); }
}
