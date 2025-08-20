import { useState, useEffect } from "react";
import { IoSearchOutline } from "react-icons/io5";
import { useSearchParams } from "react-router-dom";
import MovieView from "../../components/movie-view/MovieView";
import { useSearchMovie } from "../../hooks/queries/useSearchMovie";

export default function Search() {
  const [params, setParams] = useSearchParams();
  const name = params.get("name") || "";
  const [inputValue, setInputValue] = useState(name);

  const { data, isLoading, error } = useSearchMovie(inputValue);

  useEffect(() => {
    const timeout = setTimeout(() => {
      if (inputValue === "") params.delete("name");
      else params.set("name", inputValue);
      setParams(params);
    }, 500);

    return () => clearTimeout(timeout);
  }, [inputValue]);

  return (
    <>
      <div className="container mx-auto flex justify-center pt-12">
        <form>
          <div className="relative">
            <div className="absolute top-5 left-5">
              <IoSearchOutline className="text-red-700 text-2xl indent-10" />
            </div>
            <input
              className="w-[380px] h-16 bg-[#111111] rounded-[12px] text-white text-[18px] font-semibold font-[Inter] pl-14 border-none outline-none"
              type="text"
              placeholder="Name film"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
            />
          </div>
        </form>
      </div>

      <div>
        {isLoading && <p className="text-center text-gray-400 mt-6">Loading...</p>}
        {error && <p className="text-center text-red-500 mt-6">Xatolik yuz berdi.</p>}

        {data?.results?.length ? (
          <MovieView movies={data.results} />
        ) : (
          inputValue && (
            <p className="text-center text-gray-500 mt-10 text-2xl">
              Nothing found matching your request
            </p>
          )
        )}
      </div>
    </>
  );
}
