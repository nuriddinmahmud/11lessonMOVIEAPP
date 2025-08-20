import MovieView from "../../components/movie-view/MovieView";
import { useStateValue } from "../../context";
import not_found_image from "../../assets/images/nodata-Photoroom.png";

export default function Saved() {
  const [state] = useStateValue();

  if (!state.saved || state.saved.length === 0) {
    return (
      <div className="w-[500px] h-[350px] mx-auto flex justify-center items-center mt-[50px]">
        <img className="rounded-3xl" src={not_found_image} alt="not found" />
      </div>
    );
  }

  return <MovieView movies={state.saved} />;
}
