import React from "react";
import Hero from "../../components/hero/Hero";
import MovieView from "../../components/movie-view/MovieView";
import Skeleton from "../../components/skeleton/Skeleton";
import { useDiscoverMovies } from "../../hooks/queries/useDiscoverMovies";

function Home() {
  const { data, isLoading } = useDiscoverMovies({ page: 1 });

  return (
    <div>
      <Hero movies={data?.results ?? []} />
      <MovieView movies={(data?.results ?? []).slice(10)} />
      {isLoading && <Skeleton count={4} />}
    </div>
  );
}

export default React.memo(Home);
