/** Accepts only links a browser can load as an image; anything else (e.g. typed placeholder text) is ignored. */
export function isUsableImageLink(value: string | null | undefined): boolean {
  const v = value?.trim();
  if (!v) return false;
  if (v.startsWith('/') && !v.startsWith('//')) return true;
  if (/^data:image\/(png|jpe?g|webp|avif|gif);base64,/i.test(v)) return true;
  try { const u = new URL(v); return u.protocol === 'https:' || u.protocol === 'http:'; } catch { return false; }
}

/** Course cover: a valid configured link, else the bundled artwork, else none. */
export function courseImageSrc(thumbnail: string | null | undefined, fallback?: string): string | undefined {
  const value = thumbnail?.trim();
  // Lovable's private asset route is absent from standalone deployments.
  if (value?.startsWith('/__l5e/assets-v1/')) return fallback;
  return isUsableImageLink(value) ? value : fallback;
}
