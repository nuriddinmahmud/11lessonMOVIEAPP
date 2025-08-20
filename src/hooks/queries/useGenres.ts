import { useQuery } from "@tanstack/react-query";
import { api } from "../../api/client";

export interface Genre {
  id: number;
  name: string;
}

interface GenresResponse {
  genres: Genre[];
}

export function useGenres() {
  return useQuery({
    queryKey: ["genres"],
    queryFn: async () => {
      const { data } = await api.get<GenresResponse>("/genre/movie/list");
      return data;
    },
    staleTime: 24 * 60 * 60 * 1000, // 1 day
  });
}
