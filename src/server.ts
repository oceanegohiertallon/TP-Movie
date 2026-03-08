import { ScreeningRepository } from "./Infrastructure/ScreeningRepository";
import { MovieRepository } from "./Infrastructure/MovieRepository";
import { pool } from "./Infrastructure/DB";
import { router } from "./Router/router";
import {
  createServer,
  type IncomingMessage,
  type ServerResponse,
} from "node:http";

const PORT = Number(process.env.PORT ?? 3000);

const movies = new MovieRepository(pool);
const screenings = new ScreeningRepository(pool);
const deps = { pool, movies, screenings };

const server = createServer(
  async (req: IncomingMessage, res: ServerResponse) => {
    await router(req, res, deps);
  },
);

server.listen(PORT, "0.0.0.0", () => {
  console.log(`http://localhost:${PORT}`);
});
