import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { API_BASE_URL } from "@/lib/constants";
import type { Car, ProductsResponse } from "@/lib/types";
import FavouriteButton from "@/app/components/FavouriteButton";

type Params = Promise<{ id: string }>;

async function getCar(id: string): Promise<Car | null> {
  const res = await fetch(`${API_BASE_URL}/products/${id}`);

  if (res.status === 404) {
    return null;
  }

  if (!res.ok) {
    throw new Error("Failed to fetch car");
  }

  return res.json();
}

// Pre-renders a page for every known car id at build time (SSG for this route)
export async function generateStaticParams() {
  const res = await fetch(
    `${API_BASE_URL}/products/category/vehicle?limit=0`
  );
  const data: ProductsResponse = await res.json();
  return data.products.map((car) => ({ id: String(car.id) }));
}

export async function generateMetadata({
  params,
}: {
  params: Params;
}): Promise<Metadata> {
  const { id } = await params;
  const car = await getCar(id);

  if (!car) {
    return { title: "Car not found - Mini Car Catalogue" };
  }

  return { title: `${car.title} - Mini Car Catalogue` };
}

export default async function CarDetailPage({ params }: { params: Params }) {
  const { id } = await params;
  const car = await getCar(id);

  if (!car) {
    notFound();
  }

  return (
    <div>
      <Link href="/cars" className="text-sm text-gray-600 hover:text-black dark:text-gray-400 dark:hover:text-white">
        &larr; Back to all cars
      </Link>

      <div className="mt-4 flex items-start justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">{car.title}</h1>
          <p className="mt-1 text-gray-600 dark:text-gray-400">{car.brand}</p>
        </div>
        <FavouriteButton car={car} />
      </div>
      <p className="mt-2 text-lg font-semibold">
        ${car.price.toLocaleString()}
      </p>
      <p className="mt-6 text-gray-700 dark:text-gray-300">{car.description}</p>
      <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3">
        {car.images.map((src, index) => (
          <div
            key={src}
            className="relative aspect-square overflow-hidden rounded bg-gray-50 dark:bg-gray-800"
          >
            <Image
              src={src}
              alt={`${car.title} photo ${index + 1}`}
              fill
              className="object-contain"
            />
          </div>
        ))}
      </div>
    </div>
  );
}
