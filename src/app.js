import express from 'express';
import cors from 'cors';
import { productosRoutes } from './routes/productos.route.js';
import { biRoutes } from './routes/bi.route.js';
import { errorHandler } from './middlewares/errorHandler.js';

const app = express();

app.use(cors());
app.use(express.json());

// ── Routes ────────────────────────────────────────────────────
app.use('/api/productos', productosRoutes);
app.use('/api/bi',        biRoutes);

// ── 404 ───────────────────────────────────────────────────────
app.use((req, res) => {
  res.status(404).json({ ok: false, error: 'Ruta no encontrada' });
});

// ── Global error handler ──────────────────────────────────────
app.use(errorHandler);

export { app };
