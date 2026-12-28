import Image from "next/image";
import Link from "next/link";
import { API_BASE_URL } from "@/lib/constants";
import type { Car, ProductsResponse } from "@/lib/types";

async function getAllCars(): Promise<Car[]> {
  const res = await fetch(
    `${API_BASE_URL}/products/category/vehicle?limit=0`,
    {
      cache: "no-store", // SSR: always fetch fresh data, never cache
    }
  );

  if (!res.ok) {
    throw new Error("Failed to fetch cars");
  }

  const data: ProductsResponse = await res.json();
  return data.products;
}

export default async function CarsPage() {
  const cars = await getAllCars();

  return (
    <div>
      <h1 className="text-2xl font-bold">All Cars</h1>
      <p className="mt-2 text-gray-600 dark:text-gray-400">
        All cars in the catalogue.
      </p>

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
    </div>
  );
}
