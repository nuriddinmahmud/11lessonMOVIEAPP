import { useQuery } from "@tanstack/react-query";
import { api } from "../../api/client";
import type { Movie, PagedResponse } from "../../types/movie";

export function useDiscoverMovies(opts: {
  page?: number | string;
  with_genres?: string;      
  without_genres?: string;    
}) {
  const { page = 1, with_genres, without_genres } = opts;

  return useQuery<PagedResponse<Movie>>({
    queryKey: ["movies", "discover", page, with_genres, without_genres],
    queryFn: async () => {
      const { data } = await api.get<PagedResponse<Movie>>("/discover/movie", {
        params: { page, with_genres, without_genres },
      });
      return data;
    },
    placeholderData: (prev) => prev, 
  });
}
