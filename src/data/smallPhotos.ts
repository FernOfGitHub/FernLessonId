/**
 * The build makes a small copy of every photo in pictures/. Pages show the small copies, and the full
 * photo is downloaded only when someone enlarges it. New photos are included automatically.
 */
const fullPhotos = import.meta.glob<string>('../../pictures/**/*.{jpg,JPG}', {
  eager: true,
  import: 'default',
});
const smallPhotos = import.meta.glob<string>('../../pictures/**/*.{jpg,JPG}', {
  eager: true,
  import: 'default',
  query: '?w=640&format=webp&quality=78',
});

const smallByFull = new Map(Object.entries(fullPhotos).map(([path, full]) => [full, smallPhotos[path]]));

/** The small copy of a photo, or the picture itself when it has none, as with the drawings. */
export const smallCopy = (src: string): string => smallByFull.get(src) ?? src;
