"use client";

import { useState } from "react";
import Image from "next/image";
import { ALLOWED_TYPES, MAX_SIZE_BYTES } from "@/lib/constants";

export default function NewCarPage() {
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [imageError, setImageError] = useState<string | null>(null);
  const [formError, setFormError] = useState<string | null>(null);
  const [uploadedUrl, setUploadedUrl] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  function handleFileChange(event: React.ChangeEvent<HTMLInputElement>) {
    const selected = event.target.files?.[0] ?? null;
    setUploadedUrl(null);

    if (!selected) {
      setFile(null);
      setPreview(null);
      setImageError(null);
      return;
    }

    if (!ALLOWED_TYPES.includes(selected.type)) {
      setFile(null);
      setPreview(null);
      setImageError("Only JPG, PNG or WebP images are allowed.");
      return;
    }

    if (selected.size > MAX_SIZE_BYTES) {
      setFile(null);
      setPreview(null);
      setImageError("Image must be 2MB or smaller.");
      return;
    }

    setImageError(null);
    setFile(selected);
    setPreview(URL.createObjectURL(selected));
  }

  async function handleSubmit(event: React.SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    setFormError(null);
    setUploadedUrl(null);

    if (!name.trim()) {
      setFormError("Please enter a name.");
      return;
    }

    const priceNumber = Number(price);
    if (!price || Number.isNaN(priceNumber) || priceNumber <= 0) {
      setFormError("Please enter a valid price.");
      return;
    }

    if (!file) {
      setFormError("Please select an image.");
      return;
    }

    setSubmitting(true);
    try {
      const body = new FormData();
      body.append("image", file);

      const res = await fetch("/api/upload", { method: "POST", body });
      const data = await res.json();

      if (!res.ok) {
        setFormError(data.error ?? "Upload failed.");
        return;
      }

      setUploadedUrl(data.url);
    } catch {
      setFormError("Something went wrong while uploading. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div>
      <h1 className="text-2xl font-bold">Add Car</h1>
      <p className="mt-2 text-gray-600 dark:text-gray-400">
        This is a practice form — the car won&apos;t be added to the catalogue,
        but the image upload is real.
      </p>

      <form onSubmit={handleSubmit} className="mt-6 max-w-sm space-y-4">
        <div>
          <label htmlFor="name" className="block text-sm font-medium">
            Name
          </label>
          <input
            id="name"
            type="text"
            value={name}
            onChange={(event) => setName(event.target.value)}
            className="mt-1 w-full rounded border border-gray-300 px-3 py-1.5 text-sm dark:border-gray-700 dark:bg-gray-900"
          />
        </div>

        <div>
          <label htmlFor="price" className="block text-sm font-medium">
            Price
          </label>
          <input
            id="price"
            type="number"
            min="0"
            value={price}
            onChange={(event) => setPrice(event.target.value)}
            className="mt-1 w-full rounded border border-gray-300 px-3 py-1.5 text-sm dark:border-gray-700 dark:bg-gray-900"
          />
        </div>

        <div>
          <label htmlFor="image" className="block text-sm font-medium">
            Image
          </label>
          <input
            id="image"
            type="file"
            accept="image/jpeg,image/png,image/webp"
            onChange={handleFileChange}
            className="mt-1 w-full text-sm"
          />
          {imageError && (
            <p className="mt-1 text-sm text-red-600 dark:text-red-400">{imageError}</p>
          )}
          {preview && (
            <div className="relative mt-3 aspect-square w-32 overflow-hidden rounded bg-gray-50 dark:bg-gray-800">
              <Image src={preview} alt="Selected preview" fill className="object-contain" />
            </div>
          )}
        </div>

        {formError && <p className="text-sm text-red-600 dark:text-red-400">{formError}</p>}

        <button
          type="submit"
          disabled={submitting}
          className="rounded border border-gray-300 px-3 py-1.5 text-sm hover:bg-gray-100 disabled:opacity-50 dark:border-gray-700 dark:hover:bg-gray-800"
        >
          {submitting ? "Uploading…" : "Add car"}
        </button>
      </form>

      {uploadedUrl && (
        <div className="mt-6 rounded border border-green-200 bg-green-50 p-4 dark:border-green-900 dark:bg-green-950">
          <p className="text-sm font-medium text-green-800 dark:text-green-400">
            Upload successful.
          </p>
          <div className="relative mt-3 aspect-square w-32 overflow-hidden rounded bg-white dark:bg-gray-900">
            <Image src={uploadedUrl} alt={name} fill className="object-contain" />
          </div>
        </div>
      )}
    </div>
  );
}
