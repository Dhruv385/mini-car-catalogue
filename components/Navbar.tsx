import Link from "next/link";

const links = [
  { href: "/", label: "Home" },
  { href: "/cars", label: "All Cars" },
  { href: "/favourites", label: "Favourites" },
  { href: "/cars/new", label: "Add Car" },
];

export default function Navbar() {
  return (
    <header className="border-b border-black/10 dark:border-white/15">
      <nav className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-3 px-4 py-4 sm:px-6">
        <Link href="/" className="text-lg font-semibold tracking-tight">
          🚗 Mini Car Catalogue
        </Link>
        <ul className="flex flex-wrap items-center gap-4 text-sm font-medium sm:gap-6">
          {links.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className="text-foreground/80 transition-colors hover:text-foreground"
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
