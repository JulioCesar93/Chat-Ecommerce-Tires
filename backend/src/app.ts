import cors from "@fastify/cors";
import Fastify from "fastify";

export async function buildApp() {
  const app = Fastify({
    logger: true,
  });

  await app.register(cors, { origin: true });

  app.get("/teste", async () => ({
    status: true,
    message: "FUNCIONOUUU!",
  }));

  // CARREGAR ROTAS
  //  /tires  < cadastro de pneus 

  return app;
}