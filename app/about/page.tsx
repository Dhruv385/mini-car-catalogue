export default function AboutPage() {
  return (
    <div>
      <h1 className="text-2xl font-bold">About</h1>
      <p className="mt-4 text-gray-700 dark:text-gray-300">
        Mini Car Catalogue is a small practice project built with Next.js, the
        App Router, TypeScript and Tailwind CSS. It browses a catalogue of
        cars from a public practice API, and lets you view car details, save
        favourites on your own device, and add a car of your own.
      </p>
      <p className="mt-4 text-gray-700 dark:text-gray-300">
        This page is statically generated at build time, since its content
        never changes between requests.
      </p>
    </div>
  );
}
