import { Router } from 'express';
import { analisisProveedores, historialCliente, topProductos } from '../controllers/bi.controller.js';

export const biRoutes = Router();

// GET /api/bi/proveedores
biRoutes.get('/proveedores', analisisProveedores);

// GET /api/bi/clientes/:cliente_id/historial
biRoutes.get('/clientes/:cliente_id/historial', historialCliente);

// GET /api/bi/top-productos?categoria=Electronics
biRoutes.get('/top-productos', topProductos);
