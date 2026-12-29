// Phones download smaller copies of the photos (800 or 1200 pixels wide) instead of the full 1600.
// The browser picks the smallest copy that is still sharp on the visitor's screen, so nothing looks blurry.
// The smaller copies are made by scripts/images.mjs in the SiteGround build only (VITE_RESPONSIVE_IMAGES=1).
// Without that, the photos load exactly as before.
const ON = import.meta.env.VITE_RESPONSIVE_IMAGES === '1';

export function pic(src: string): { src: string; srcSet?: string; sizes?: string } {
  if (!ON || !/\.jpe?g$/i.test(src)) return { src };
  const base = src.replace(/\.jpe?g$/i, '');
  return { src, srcSet: `${base}-w800.jpg 800w, ${base}-w1200.jpg 1200w, ${src} 1600w`, sizes: '100vw' };
}
