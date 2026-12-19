import { galleries } from "./galleries.js";

const files = import.meta.glob("../assets/galleries/*/*.jpg", { eager: true, import: "default" });

const natural = (a, b) => a.localeCompare(b, undefined, { numeric: true });

export function photosIn(folder) {
  return Object.keys(files)
    .filter((path) => path.split("/").at(-2) === folder)
    .sort(natural)
    .map((path) => {
      const file = path.split("/").at(-1);
      return { file, key: file.replace(/\.jpg$/, ""), src: files[path] };
    });
}

// Only galleries whose photos are in src/assets/galleries are published.
export const published = galleries.filter((g) => photosIn(g.slug).length > 0);

// Sizes to generate: enough for high-density screens, never larger than the source.
export const widthsFor = (src) => {
  const max = Math.min(src.width, 2400);
  return [480, 768, 1080, 1440, 1920].filter((w) => w < max).concat(max);
};
export const QUALITY = 90;

export function galleryPhotos(gallery) {
  return photosIn(gallery.slug).map((p, i) => ({
    ...p,
    alt: gallery.alt[p.key] ?? `${gallery.name}, ${gallery.type.toLowerCase()}, photo ${i + 1}`,
  }));
}

export function coverOf(gallery) {
  return galleryPhotos(gallery).find((p) => p.file === gallery.cover) ?? galleryPhotos(gallery)[0];
}

export function photo(gallerySlug, key) {
  const gallery = galleries.find((g) => g.slug === gallerySlug);
  return galleryPhotos(gallery).find((p) => p.key === key);
}
