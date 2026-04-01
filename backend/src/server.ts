import { buildApp } from "./app.js";

async function bootstrap() {
  const app = await buildApp();

  try {
    await app.listen({
      port: 3333,
      host: "0.0.0.0",
    });
  } catch (err) {
    app.log.error(err, "falha ao inicializar.");
    process.exit(1);
  }
}

void bootstrap();