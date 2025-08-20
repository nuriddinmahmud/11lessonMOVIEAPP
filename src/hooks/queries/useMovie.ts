import { useQuery } from "@tanstack/react-query";
import { api } from "../../api/client";
import type { MovieDetail } from "../../types/movie";

export function useMovie(id?: string) {
  return useQuery({
    enabled: !!id,
    queryKey: ["movie", id],
    queryFn: async () => {
      const { data } = await api.get<MovieDetail>(`/movie/${id}`);
      return data;
    },
  });
}
