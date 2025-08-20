import { useGenres } from "../../hooks/queries/useGenres";

type Props = {
  handleChangeGenre: (id: string) => void;
  genres: string; // masalan "-28-12"
};

export default function Genres({ handleChangeGenre, genres }: Props) {
  const { data } = useGenres();

  const active = genres.split("-").slice(1); // ["28","12",...]

  return (
    <div className="container mx-auto pt-4 flex gap-3 overflow-auto scrollbar-hidden">
      {data?.genres?.map((g) => {
        const isActive = active.includes(g.id.toString());
        return (
          <div
            key={g.id}
            onClick={() => handleChangeGenre(g.id.toString())}
            className={`${
              isActive
                ? "bg-red-700 flex min-w-[136px] h-[48px] text-nowrap rounded-[12px] select-none items-center justify-center text-white cursor-pointer font-[Inter]"
                : "flex min-w-[136px] h-[48px] text-nowrap bg-[#1D1D1D] rounded-[12px] items-center justify-center text-white cursor-pointer font-[Inter]"
            } text-nowrap cursor-pointer select-none px-4 rounded-2xl`}
          >
            <span>{g.name}</span>
          </div>
        );
      })}
    </div>
  );
}
