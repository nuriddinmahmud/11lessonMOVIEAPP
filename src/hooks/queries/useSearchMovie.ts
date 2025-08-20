import { useQuery, keepPreviousData } from "@tanstack/react-query";
import { api } from "../../api/client";
import type { Movie, PagedResponse } from "../../types/movie";

export function useSearchMovie(query: string, page: number = 1) {
  return useQuery({
    enabled: !!query,
    queryKey: ["movies", "search", query, page],
    queryFn: async () => {
      const { data } = await api.get<PagedResponse<Movie>>("/search/movie", {
        params: { query, page },
      });
      return data;
    },
    placeholderData: keepPreviousData, 
  });
}
