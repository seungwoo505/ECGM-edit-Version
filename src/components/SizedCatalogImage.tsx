import type { ImgHTMLAttributes } from 'react';
import { preload } from 'react-dom';
import { avifWidths, fitWidths, thumbnailWidths } from './image-variants.mjs';

export type CatalogPhoto = { image: string; width: number; height: number };

type Props = Omit<ImgHTMLAttributes<HTMLImageElement>, 'src' | 'srcSet' | 'alt'> & {
  photo: CatalogPhoto;
  alt: string;
  kind?: 'thumbnail' | 'preview' | 'detail';
  preloadPhoto?: boolean;
};

export function SizedCatalogImage({ photo, alt, sizes, kind = 'thumbnail', loading = 'lazy', preloadPhoto, ...props }: Props) {
  const { image: src, width, height } = photo;
  const widths = kind === 'thumbnail' ? thumbnailWidths(src, width) :
    fitWidths(width, kind === 'detail' ? [320, 640, 1280] : [320, 640]);
  const avif = avifWidths(src, width, kind);
  const displaySizes = loading === 'lazy' && sizes ? 'auto, ' + sizes : sizes;
  const base = '/optimized/' + src.slice('/image/'.length).split('/').map(encodeURIComponent).join('/');
  const candidates = (sizes: number[], format: string) =>
    sizes.map(size => base + '.' + size + '.' + format + ' ' + size + 'w').join(', ');
  const webpSrcSet = candidates(widths, 'webp');
  const avifSrcSet = candidates(avif, 'avif');
  if (preloadPhoto) {
    const format = avifSrcSet ? 'avif' : 'webp';
    preload(base + '.' + (avif[0] ?? widths[0]) + '.' + format, {
      as: 'image', type: 'image/' + format, fetchPriority: 'high',
      imageSrcSet: avifSrcSet || webpSrcSet, imageSizes: displaySizes,
    });
  }
  const image = (
    // eslint-disable-next-line @next/next/no-img-element
    <img {...props} src={base + '.' + widths[0] + '.webp'} srcSet={webpSrcSet}
      width={width} height={height} sizes={displaySizes} loading={loading} decoding={preloadPhoto ? 'sync' : 'async'} alt={alt} />
  );
  if (!avif.length) return image;
  return (
    <picture>
      <source type="image/avif" srcSet={avifSrcSet} sizes={displaySizes} />
      {image}
    </picture>
  );
}
