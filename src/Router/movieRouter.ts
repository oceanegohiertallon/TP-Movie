import type { MovieRepository } from "../Infrastructure/MovieRepository.js";
import { MovieController } from "../Controller/MovieController.js";
import type { IncomingMessage, ServerResponse } from "node:http";

export async function movieRouter(
  req: IncomingMessage,
  res: ServerResponse,
  movies: MovieRepository,
) {
  const [path] = (req.url ?? "/").split("?", 2);
  if (req.method === "GET" && path === "/movies") {
    const movieController = new MovieController(movies);
    await movieController.listMovies(res);
    return;
  }
}
