import { useQuery } from "@tanstack/react-query";
import { api } from "../../api/client";

interface ImageItem {
  aspect_ratio: number;
  file_path: string;
  height: number;
  width: number;
  vote_average: number;
  vote_count: number;
}
interface ImagesResponse {
  backdrops: ImageItem[];
  posters: ImageItem[];
}

export function useMovieImages(id?: string) {
  return useQuery({
    enabled: !!id,
    queryKey: ["movie", id, "images"],
    queryFn: async () => {
      const { data } = await api.get<ImagesResponse>(`/movie/${id}/images`);
      return data;
    },
  });
}
