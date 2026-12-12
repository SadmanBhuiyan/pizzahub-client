"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ImagePlus, Loader2, Save, X } from "lucide-react";
import { toast } from "sonner";
import { createMenuItem, updateMenuItem, uploadImage } from "@/lib/api";
import { CATEGORIES, FALLBACK_IMAGE } from "@/lib/constants";
import { Button, buttonVariants } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";

export default function MenuItemForm({ initial = null, mode = "create" }) {
  const router = useRouter();
  const fileRef = useRef(null);
  const galleryRef = useRef(null);

  const [name, setName] = useState(initial?.name || "");
  const [description, setDescription] = useState(initial?.description || "");
  const [category, setCategory] = useState(
    initial?.category || CATEGORIES[0]
  );
  const [price, setPrice] = useState(initial?.price ? String(initial.price) : "");
  const [location, setLocation] = useState(initial?.location || "");
  const [image, setImage] = useState(initial?.image || "");
  const [gallery, setGallery] = useState(
    (initial?.images || []).filter((entry) => entry && entry !== initial?.image)
  );
  const [isVegetarian, setIsVegetarian] = useState(
    Boolean(initial?.isVegetarian)
  );
  const [ingredients, setIngredients] = useState(
    (initial?.ingredients || []).join(", ")
  );
  const [uploading, setUploading] = useState(false);
  const [galleryUploading, setGalleryUploading] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleUpload = async (event) => {
    const file = event.target.files?.[0];
    if (!file) return;

    setUploading(true);

    try {
      const data = await uploadImage(file);
      setImage(data.url);
      toast.success("Image uploaded");
    } catch (uploadError) {
      toast.error(uploadError.message);
    } finally {
      setUploading(false);
      if (fileRef.current) fileRef.current.value = "";
    }
  };

  const addGalleryUrls = (urls) => {
    setGallery((current) =>
      [...new Set([...current, ...urls].map((entry) => entry.trim()).filter(Boolean))].slice(
        0,
        4
      )
    );
  };

  const handleGalleryUpload = async (event) => {
    const files = Array.from(event.target.files || []);
    if (!files.length) return;

    setGalleryUploading(true);

    try {
      const uploaded = [];
      for (const file of files.slice(0, 4 - gallery.length)) {
        const data = await uploadImage(file);
        uploaded.push(data.url);
      }
      addGalleryUrls(uploaded);
      if (uploaded.length) toast.success("Gallery image uploaded");
    } catch (uploadError) {
      toast.error(uploadError.message);
    } finally {
      setGalleryUploading(false);
      if (galleryRef.current) galleryRef.current.value = "";
    }
  };

  const removeGalleryImage = (url) => {
    setGallery((current) => current.filter((entry) => entry !== url));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");

    if (name.trim().length < 3) {
      return setError("Name must be at least 3 characters");
    }

    if (description.trim().length < 10) {
      return setError("Description must be at least 10 characters");
    }

    if (location.trim().length < 2) {
      return setError("Please add the area or city this item is available in");
    }

    if (!Number(price) || Number(price) < 1) {
      return setError("Price must be at least $1");
    }

    if (!image) {
      return setError("Please upload an image or paste an image URL");
    }

    const payload = {
      name: name.trim(),
      description: description.trim(),
      category,
      price: Number(price),
      location: location.trim(),
      image,
      images: gallery,
      isVegetarian,
      ingredients: ingredients
        .split(",")
        .map((entry) => entry.trim())
        .filter(Boolean),
    };

    setLoading(true);

    try {
      if (mode === "edit") {
        await updateMenuItem(initial._id, payload);
        toast.success("Menu item updated");
      } else {
        await createMenuItem(payload);
        toast.success("Menu item submitted for admin approval");
      }

      router.push("/dashboard/vendor/menu");
    } catch (requestError) {
      setError(requestError.message);
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="grid gap-4 lg:grid-cols-3">
      <div className="space-y-4 lg:col-span-2">
        {error && (
          <div
            role="alert"
            className="rounded-xl border border-destructive/20 bg-tomato-soft px-3 py-2.5 text-sm font-medium text-destructive"
          >
            {error}
          </div>
        )}

        <div className="rounded-2xl bg-card p-5 ring-1 ring-foreground/8">
          <h2 className="font-display text-lg font-semibold">Pizza details</h2>

          <div className="mt-4 space-y-4">
            <div>
              <Label htmlFor="name" className="mb-1.5">
                Item name
              </Label>
              <Input
                id="name"
                className="h-11"
                placeholder="Margherita Classica"
                value={name}
                onChange={(event) => setName(event.target.value)}
              />
            </div>

            <div>
              <Label htmlFor="description" className="mb-1.5">
                Description
              </Label>
              <Textarea
                id="description"
                rows={4}
                placeholder="Tell customers what makes this pizza special..."
                value={description}
                onChange={(event) => setDescription(event.target.value)}
              />
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <Label htmlFor="category" className="mb-1.5">
                  Category
                </Label>
                <select
                  id="category"
                  value={category}
                  onChange={(event) => setCategory(event.target.value)}
                  className="h-11 w-full rounded-xl border border-border bg-surface px-3 text-sm font-medium outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  {CATEGORIES.map((entry) => (
                    <option key={entry} value={entry}>
                      {entry}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <Label htmlFor="price" className="mb-1.5">
                  Base price (USD)
                </Label>
                <Input
                  id="price"
                  type="number"
                  min="1"
                  step="0.01"
                  className="h-11"
                  placeholder="12.99"
                  value={price}
                  onChange={(event) => setPrice(event.target.value)}
                />
              </div>
            </div>

            <div>
              <Label htmlFor="location" className="mb-1.5">
                Location
              </Label>
              <Input
                id="location"
                className="h-11"
                placeholder="Dhanmondi, Dhaka"
                value={location}
                onChange={(event) => setLocation(event.target.value)}
              />
              <p className="mt-1 text-xs text-ink-soft">
                The area or city customers can order this item from.
              </p>
            </div>

            <div>
              <Label htmlFor="ingredients" className="mb-1.5">
                Ingredients
              </Label>
              <Input
                id="ingredients"
                className="h-11"
                placeholder="Mozzarella, tomato, basil"
                value={ingredients}
                onChange={(event) => setIngredients(event.target.value)}
              />
              <p className="mt-1 text-xs text-ink-soft">
                Separate ingredients with commas.
              </p>
            </div>

            <div className="flex items-center justify-between rounded-xl bg-surface p-3 ring-1 ring-border">
              <div>
                <p className="text-sm font-semibold">Vegetarian</p>
                <p className="text-xs text-ink-soft">
                  Adds a green veg tag to your menu card.
                </p>
              </div>
              <Switch checked={isVegetarian} onCheckedChange={setIsVegetarian} />
            </div>
          </div>
        </div>
      </div>

      <aside className="space-y-4">
        <div className="rounded-2xl bg-card p-5 ring-1 ring-foreground/8">
          <h2 className="font-display text-lg font-semibold">Menu image</h2>

          <div className="relative mt-4 aspect-[4/3] overflow-hidden rounded-xl ring-1 ring-border">
            <Image
              src={image || FALLBACK_IMAGE}
              alt="Menu item preview"
              fill
              sizes="360px"
              className="object-cover"
            />
          </div>

          <input
            ref={fileRef}
            type="file"
            accept="image/*"
            className="hidden"
            onChange={handleUpload}
          />

          <Button
            type="button"
            variant="outline"
            className="mt-3 w-full"
            disabled={uploading}
            onClick={() => fileRef.current?.click()}
          >
            {uploading ? (
              <>
                <Loader2 className="animate-spin" /> Uploading...
              </>
            ) : (
              <>
                <ImagePlus /> Upload image
              </>
            )}
          </Button>

          <div className="mt-3">
            <Label htmlFor="imageUrl" className="mb-1.5 text-xs">
              or paste an image URL
            </Label>
            <Input
              id="imageUrl"
              className="h-10"
              placeholder="https://..."
              value={image}
              onChange={(event) => setImage(event.target.value)}
            />
          </div>
        </div>

        <div className="rounded-2xl bg-card p-5 ring-1 ring-foreground/8">
          <h2 className="font-display text-lg font-semibold">Gallery</h2>
          <p className="mt-1 text-xs text-ink-soft">
            Optional extra photos beyond the main image (up to 4).
          </p>

          {gallery.length > 0 && (
            <ul className="mt-3 grid grid-cols-2 gap-2">
              {gallery.map((url) => (
                <li
                  key={url}
                  className="group relative aspect-square overflow-hidden rounded-lg ring-1 ring-border"
                >
                  <Image
                    src={url}
                    alt="Gallery preview"
                    fill
                    sizes="180px"
                    className="object-cover"
                  />
                  <button
                    type="button"
                    aria-label="Remove gallery image"
                    onClick={() => removeGalleryImage(url)}
                    className="absolute top-1 right-1 flex size-6 items-center justify-center rounded-full bg-black/60 text-white opacity-0 transition group-hover:opacity-100 focus-visible:opacity-100"
                  >
                    <X className="size-3.5" />
                  </button>
                </li>
              ))}
            </ul>
          )}

          <input
            ref={galleryRef}
            type="file"
            accept="image/*"
            multiple
            className="hidden"
            onChange={handleGalleryUpload}
          />

          <Button
            type="button"
            variant="outline"
            className="mt-3 w-full"
            disabled={galleryUploading || gallery.length >= 4}
            onClick={() => galleryRef.current?.click()}
          >
            {galleryUploading ? (
              <>
                <Loader2 className="animate-spin" /> Uploading...
              </>
            ) : (
              <>
                <ImagePlus /> Add gallery images
              </>
            )}
          </Button>
        </div>

        <div className="space-y-2 rounded-2xl bg-card p-5 ring-1 ring-foreground/8">
          <Button type="submit" className="h-11 w-full" disabled={loading || uploading}>
            {loading ? (
              <>
                <Loader2 className="animate-spin" /> Saving...
              </>
            ) : (
              <>
                <Save /> {mode === "edit" ? "Save changes" : "Submit for approval"}
              </>
            )}
          </Button>
          <Link
            href="/dashboard/vendor/menu"
            className={buttonVariants({ variant: "ghost", className: "w-full" })}
          >
            Cancel
          </Link>
          <p className="text-center text-xs text-ink-soft">
            New items are reviewed by an admin before they appear in the menu.
          </p>
        </div>
      </aside>
    </form>
  );
}
