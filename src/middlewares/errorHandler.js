export function errorHandler(err, req, res, _next) {
  const status = err.statusCode || 500;
  const message = err.publicMessage || err.message || 'Internal server error';
  console.error(`[ERROR] ${req.method} ${req.path} → ${status}: ${message}`);
  res.status(status).json({ ok: false, error: message });
}
