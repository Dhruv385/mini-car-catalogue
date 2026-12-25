"use client";

import { useEffect, useState } from "react";
import type { Car } from "@/lib/types";
import { isFavourite, toggleFavourite } from "@/lib/favourites";

export default function FavouriteButton({ car }: { car: Car }) {
  const [favourited, setFavourited] = useState(false);

  // Read from localStorage only after mount to avoid a server/client markup mismatch
  useEffect(() => {
    setFavourited(isFavourite(car.id));
  }, [car.id]);

  function handleClick() {
    const next = toggleFavourite(car);
    setFavourited(next.some((favourite) => favourite.id === car.id));
  }

  return (
    <button
      type="button"
      onClick={handleClick}
      className="rounded border border-gray-300 px-3 py-1.5 text-sm hover:bg-gray-100 dark:border-gray-700 dark:hover:bg-gray-800"
    >
      {favourited ? "★ Saved to favourites" : "☆ Save to favourites"}
    </button>
  );
}
