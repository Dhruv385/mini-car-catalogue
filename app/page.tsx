import Image from "next/image";
import Link from "next/link";
import { API_BASE_URL } from "@/lib/constants";
import type { Car, ProductsResponse } from "@/lib/types";
import { refreshCars } from "@/app/actions";

async function getFeaturedCars(): Promise<Car[]> {
  const res = await fetch(
    `${API_BASE_URL}/products/category/vehicle?limit=4`,
    {
      next: { revalidate: 60 },  // cached this data every 60 seconds[ISR]
    }
  );

  if (!res.ok) {
    throw new Error("Failed to fetch featured cars");
  }

  const data: ProductsResponse = await res.json();
  return data.products;
}

export default async function Home() {
  const cars = await getFeaturedCars();

  return (
    <div>
      <h1 className="text-2xl font-bold">Mini Car Catalogue</h1>
      <p className="mt-2 text-gray-600 dark:text-gray-400">
        Browse a small catalogue of cars, pulled from a practice API.
      </p>

      <div className="mt-8 flex items-center justify-between">
        <h2 className="text-lg font-semibold">Featured Cars</h2>
        <form action={refreshCars}>
          <button
            type="submit"
            className="rounded border border-gray-300 px-3 py-1.5 text-sm hover:bg-gray-100 dark:border-gray-700 dark:hover:bg-gray-800"
          >
            Refresh cars
          </button>
        </form>
      </div>

      <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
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
            <p className="text-sm text-gray-600 dark:text-gray-400">
              ${car.price.toLocaleString()}
            </p>
          </Link>
        ))}
      </div>
    </div>
  );
}
