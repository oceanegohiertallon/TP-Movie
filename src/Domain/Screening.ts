export type Screening = {
  id: number;
  movieId: number;
  room: {
    id: number;
    name: string;
    capacity: number;
  };
  startTime: string;
  price: number;
};
