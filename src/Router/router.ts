import type { ScreeningRepository } from "../Infrastructure/ScreeningRepository.js";
import type { MovieRepository } from "../Infrastructure/MovieRepository.js";
import type { IncomingMessage, ServerResponse } from "node:http";
import { movieRouter } from "../Router/movieRouter";
import { screeningRouter } from "./screeningRouter";
import type { Pool } from "pg";
import { z } from "zod";

const MovieIdSchema = z.coerce.number().int().positive();

type RouterDeps = {
  pool: Pool;
  movies: MovieRepository;
  screenings: ScreeningRepository;
};

export function sendJson(
  res: ServerResponse,
  status: number,
  data: unknown,
): void {
  res.writeHead(status, { "content-type": "application/json; charset=utf-8" });
  res.end(JSON.stringify(data));
}

export function sendError(
  res: ServerResponse,
  status: number,
  error: string,
): void {
  sendJson(res, status, { ok: false, error });
}

export function sendSuccess(
  res: ServerResponse,
  status: number,
  items: unknown,
): void {
  sendJson(res, status, { ok: true, items });
}

export async function router(
  req: IncomingMessage,
  res: ServerResponse,
  deps: RouterDeps,
): Promise<void> {
  const { movies, screenings } = deps;
  const [path] = (req.url ?? "/").split("?", 2);

  if (req.method === "GET" && path === "/health") {
    sendJson(res, 200, { ok: true });
    return;
  }

  await movieRouter(req, res, movies);
  if (res.writableEnded) return;

  await screeningRouter(req, res, screenings);
  if (res.writableEnded) return;

  sendError(res, 404, "Not found");
}
