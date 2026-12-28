import type { ImageMetadata } from 'astro';

export const photoQuality = 85;

/** Output widths up to the full file, so 2x and 3x screens get a sharp photo. */
export const photoWidths = ({ width }: ImageMetadata) => [
  ...[320, 640, 960, 1440, 1920, 2880].filter((step) => step < width),
  width,
];
