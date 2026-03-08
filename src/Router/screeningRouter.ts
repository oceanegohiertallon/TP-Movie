import type { ScreeningRepository } from "../Infrastructure/ScreeningRepository.js";
import { ScreeningController } from "../Controller/ScreeningController.js";
import type { IncomingMessage, ServerResponse } from "node:http";

export async function screeningRouter(
  req: IncomingMessage,
  res: ServerResponse,
  screenings: ScreeningRepository,
) {
  const [path] = (req.url ?? "/").split("?", 2);
  const segments = (path ?? "/").split("/").filter(Boolean);

  if (
    req.method === "GET" &&
    segments.length === 3 &&
    segments[0] === "movies" &&
    segments[2] === "screenings"
  ) {
    const screeningController = new ScreeningController(screenings);
    await screeningController.listByMovieId(res, segments[1]!);
    return;
  }
}
