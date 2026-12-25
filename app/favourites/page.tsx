"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import type { Car } from "@/lib/types";
import { getFavourites } from "@/lib/favourites";

export default function FavouritesPage() {
  const [cars, setCars] = useState<Car[]>([]);

  useEffect(() => {
    setCars(getFavourites());
  }, []);

  return (
    <div>
      <h1 className="text-2xl font-bold">Favourites</h1>
      <p className="mt-2 text-gray-600 dark:text-gray-400">
        Cars you&apos;ve saved on this device.
      </p>

      {cars.length === 0 ? (
        <p className="mt-6 text-gray-600 dark:text-gray-400">
          You haven&apos;t saved any cars yet. Browse{" "}
          <Link href="/cars" className="underline">
            all cars
          </Link>{" "}
          and tap &ldquo;Save to favourites&rdquo; on one you like.
        </p>
      ) : (
        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {cars.map((car) => (
            <Link
              key={car.id}
              href={`/cars/${car.id}`}
              className="rounded border border-gray-200 p-3 hover:border-gray-400 dark:border-gray-800 dark:hover:border-gray-600"
            >
              <div className="relative aspect-square w-full overflow-hidden rounded bg-gray-50 dark:bg-gray-800">
                <Image
                  src={car.thumbnail}
                  alt={car.title}
                  fill
                  className="object-contain"
                />
              </div>
              <p className="mt-2 font-medium">{car.title}</p>
              <p className="text-sm text-gray-600 dark:text-gray-400">{car.brand}</p>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                ${car.price.toLocaleString()}
              </p>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
