// src/api/image.ts
export const posterUrl = (
  path: string | null,
  size: "w185" | "w342" | "w500" | "original" = "w342"
) => {
  if (!path) return "https://via.placeholder.com/342x513?text=No+Image";
  return `${import.meta.env.VITE_TMDB_IMG}${size}${path}`;
};
