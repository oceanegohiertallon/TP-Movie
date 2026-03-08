import { Movie } from "../Domain/Movie";
import { Pool } from "pg";

export class MovieRepository {
  constructor(private readonly pool: Pool) {}

  async list(): Promise<Movie[]> {
    const result = await this.pool.query<Movie>(
      `select
        id,
        title,
        description,
        duration_minutes as "durationMinutes",
        rating,
        release_date::text as "releaseDate"
        from movies
        order by id asc;`,
    );
    return result.rows;
  }
}
