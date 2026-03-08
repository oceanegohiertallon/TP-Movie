import type { ScreeningRepository } from "../Infrastructure/ScreeningRepository.js";
import type { ServerResponse } from "node:http";
import { z } from "zod";

const MovieIdSchema = z.coerce.number().int().positive();

export class ScreeningController {
  constructor(private screenings: ScreeningRepository) {}

  private sendJson(res: ServerResponse, status: number, data: unknown) {
    res.writeHead(status, {
      "content-type": "application/json; charset=utf-8",
    });
    res.end(JSON.stringify(data));
  }

  async listByMovieId(res: ServerResponse, movieId: string) {
    try {
      // 400
      const parsedMovieId = MovieIdSchema.safeParse(movieId);
      if (!parsedMovieId.success) {
        this.sendJson(res, 400, { ok: false, error: "Invalid movie id" });
        return;
      }

      // récupére les données
      const items = await this.screenings.listByMovieId(parsedMovieId.data);

      // 404
      if (!items || items.length === 0) {
        this.sendJson(res, 404, { ok: false, error: "No screenings found" });
        return;
      }

      // 200
      this.sendJson(res, 200, { ok: true, items });
    } catch (error) {
      // 500
      console.error("Error listing screenings:", error);
      this.sendJson(res, 500, { ok: false, error: "Internal server error" });
    }
  }
}
