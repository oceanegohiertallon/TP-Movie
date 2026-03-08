import type { MovieRepository } from "../Infrastructure/MovieRepository.js";
import type { ServerResponse } from "node:http";
import { z } from "zod";

const MovieIdSchema = z.coerce.number().int().positive();

export class MovieController {
  constructor(private movies: MovieRepository) {}

  private sendJson(res: ServerResponse, status: number, data: unknown) {
    res.writeHead(status, {
      "content-type": "application/json; charset=utf-8",
    });
    res.end(JSON.stringify(data));
  }

  async listMovies(res: ServerResponse) {
    try {
      const movies = await this.movies.list();


      if (!movies || movies.length === 0) {
        this.sendJson(res, 200, { ok: true, movies });
      }

      this.sendJson(res, 200, { ok: true, movies });
    } catch (error) {
      // 500
      console.error("Error listing movies:", error);
      this.sendJson(res, 500, { ok: false, error: "Internal server error" });
    }
  }
}
