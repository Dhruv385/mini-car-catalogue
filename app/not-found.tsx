import Link from "next/link";

export default function NotFound() {
  return (
    <div>
      <h1 className="text-2xl font-bold">Page not found</h1>
      <p className="mt-2 text-gray-600">
        The page you&apos;re looking for doesn&apos;t exist.
      </p>
      <Link href="/" className="mt-4 inline-block text-gray-600 underline">
        Back to home
      </Link>
    </div>
  );
}
