// Equipment photos have a responsive AVIF source in both lists and details.
// Document and installation galleries retain their large WebP images.
const productPhoto = /^\/image\/(?:[2-8]-[^/]+|일반기기류)\//;
const galleryPhoto = /^\/image\/(?:시공사진|인증서|기타기기)\//;

export function fitWidths(width, candidates) {
  return [...new Set(candidates.map(size => Math.min(size, width)))];
}

export function isProductPhoto(image) {
  return productPhoto.test(image);
}

export function thumbnailWidths(image, width) {
  if (image.startsWith('/image/인증서/')) return fitWidths(width, [224, 320, 640]);
  if (image.startsWith('/image/시공사진/')) return fitWidths(width, [320, 336, 384, 640]);
  if (image.startsWith('/image/기타기기/')) return fitWidths(width, [320, 512, 640]);
  return fitWidths(width, isProductPhoto(image) ? [240, 320, 640] : [320, 640]);
}

export function avifWidths(image, width, kind) {
  if (kind === 'detail') return isProductPhoto(image) ? fitWidths(width, [320, 432, 480, 640, 768, 1280]) : [];
  if (!isProductPhoto(image) && !galleryPhoto.test(image)) return [];
  const compact = kind === 'preview' && productPhoto.test(image);
  return compact ? fitWidths(width, [128, 320]) : thumbnailWidths(image, width);
}
