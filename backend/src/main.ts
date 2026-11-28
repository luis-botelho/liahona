import { app } from './presentation/server.js';

const configuredPort = Number(process.env.PORT ?? 3333);
const port = Number.isInteger(configuredPort) && configuredPort > 0 ? configuredPort : 3333;

const start = async () => {
  try {
    await app.listen({
      port,
      host: '0.0.0.0',
    });

    app.log.info(`LIA Backend iniciado na porta ${port}.`);
  } catch (error) {
    app.log.error(error);
    process.exit(1);
  }
};

start();
