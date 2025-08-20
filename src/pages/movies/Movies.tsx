import { useCallback } from "react";
import { useSearchParams } from "react-router-dom";
import Pagination from "@mui/material/Pagination"; 
import Genres from "../../components/genres/Genres";
import MovieView from "../../components/movie-view/MovieView";
import Skeleton from "../../components/skeleton/Skeleton";
import { useDiscoverMovies } from "../../hooks/queries/useDiscoverMovies";

export default function Movies() {
  const [params, setParams] = useSearchParams();
  const page = params.get("page") || "1";
  let genres = params.get("genres") || "";
  const with_genres = genres.split("-").join(",").slice(1) || undefined;

  const { data, isLoading } = useDiscoverMovies({
    page,
    with_genres,
    without_genres: "18,10749,36",
  });

  window.scroll(0, 0);

  const handleChangeGenre = useCallback(
    (id: string) => {
      const arr = genres.split("-");
      if (arr.includes(id)) {
        genres = arr.filter((i) => i !== id).join("-");
      } else {
        genres += `-${id}`;
      }

      params.set("page", "1");
      if (!genres) {
        params.delete("genres");
        params.delete("page");
      } else {
        params.set("genres", genres);
      }
      setParams(params);
    },
    [genres, params, setParams]
  );

  const handleChange = (_event: React.ChangeEvent<unknown>, value: number) => {
    if (value === 1) params.delete("page");
    else params.set("page", value.toString());
    setParams(params);
  };

  return (
    <div>
      <Genres handleChangeGenre={handleChangeGenre} genres={genres} />
      <MovieView movies={data?.results ?? []} />
      {isLoading && <Skeleton count={4} />}

      <div className="container mx-auto flex justify-center mt-[50px]">
        <Pagination
          count={data ? (data.total_pages > 500 ? 500 : data.total_pages) : 1}
          size="large"
          onChange={handleChange}
          page={Number(page)}
          sx={{
            "& .MuiPagination-ul": { color: "white" },
            "& .Mui-selected": { backgroundColor: "red", color: "white" },
            "& button": { color: "white", borderColor: "white", fontSize: "18px" },
            "& .MuiPaginationItem-ellipsis": { color: "white" },
          }}
        />
      </div>
    </div>
  );
}
