
export interface Genre {
  id: number;
  name: string;
}

export interface Movie {
  id: number;
  title?: string | null;
  original_title?: string | null;
  overview?: string | null;
  release_date?: string | null;

  poster_path?: string | null;
  backdrop_path?: string | null;

  vote_average?: number | null;
  vote_count?: number | null;
  popularity?: number | null;

  adult?: boolean | null;
  original_language?: string | null;
  genre_ids?: number[];
  genres?: Genre[];
}

export interface PagedResponse<T> {
  page: number;
  results: T[];
  total_pages: number;
  total_results: number;
}


export interface MovieDetail extends Movie {

  genres: Genre[];

  runtime: number | null;
  status?: string;

  budget: number;   
  revenue: number;  

  homepage?: string | null;
  imdb_id?: string | null;
  tagline?: string | null;

  spoken_languages?: Array<{
    english_name: string;
    iso_639_1: string;
    name: string;
  }>;

  production_countries?: Array<{
    iso_3166_1: string;
    name: string;
  }>;

  production_companies?: Array<{
    id: number;
    name: string;
    logo_path: string | null;
    origin_country: string;
  }>;
}


export interface ImageItem {
  aspect_ratio: number;
  file_path: string;
  height: number;
  width: number;
  vote_average: number;
  vote_count: number;
  iso_639_1?: string | null;
}

export interface ImagesResponse {
  backdrops: ImageItem[];
  posters: ImageItem[];
  logos?: ImageItem[];
}

export type SearchMoviesResponse = PagedResponse<Movie>;

export interface VideoItem {
  id: string;
  key: string; 
  name: string;
  site: "YouTube" | "Vimeo" | string;
  type: "Trailer" | "Teaser" | "Clip" | string;
  official?: boolean;
  published_at?: string;
}

export interface VideosResponse {
  id: number;
  results: VideoItem[];
}
