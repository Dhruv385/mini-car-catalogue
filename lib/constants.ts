export const API_BASE_URL = "https://dummyjson.com";

export const links = [
  { href: "/", label: "Home" },
  { href: "/cars", label: "All Cars" },
  { href: "/favourites", label: "Favourites" },
  { href: "/cars/new", label: "Add Car" },
];

export const ALLOWED_TYPES = ["image/jpeg", "image/png", "image/webp"];
export const MAX_SIZE_BYTES = 2 * 1024 * 1024; // 2MB

export const EXTENSION_BY_TYPE: Record<string, string> = {
  "image/jpeg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
};