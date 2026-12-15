// Gallery stills are real-time renders of the actual ASTRAL X-01 model (see tools/capture-gallery.mjs).
const files = import.meta.glob("./*.jpg", { eager: true, query: "?url", import: "default" }) as Record<string, string>;
export const img = (name: string) => files[`./${name}.jpg`] ?? "";
