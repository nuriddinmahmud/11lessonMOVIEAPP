import { useQuery } from "@tanstack/react-query";
import { api } from "../../api/client";
import type { Movie, PagedResponse } from "../../types/movie";

export function useSimilarMovies(id?: string) {
  return useQuery({
    enabled: !!id,
    queryKey: ["movie", id, "similar"],
    queryFn: async () => {
      const { data } = await api.get<PagedResponse<Movie>>(`/movie/${id}/similar`);
      return data;
    },
  });
}
