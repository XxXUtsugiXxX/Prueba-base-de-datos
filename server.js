import { app } from './src/app.js';
import { env } from './src/config/env.js';
import { pingPostgres } from './src/config/postgres.js';

async function bootstrap() {
  const pgOk = await pingPostgres();
  if (!pgOk) throw new Error('No se pudo conectar a PostgreSQL');

  app.listen(env.APP_PORT, () => {
    console.log(`🚀 Servidor corriendo en http://localhost:${env.APP_PORT}`);
  });
}

bootstrap().catch((err) => {
  console.error('❌ Error al iniciar el servidor:', err);
  process.exit(1);
});
