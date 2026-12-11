import sizes from './image-sizes.json';
import type { ComponentProps } from 'react';
import { SizedCatalogImage, type CatalogPhoto } from './SizedCatalogImage';

const dimensions: Record<string, number[]> = sizes;

// Called when building a page so the browser receives just its own photos.
export function catalogPhoto(image: string): CatalogPhoto {
  const original = dimensions[image];
  if (!original) throw new Error('이미지 크기 정보가 없습니다: ' + image);
  const [width, height] = original;
  return { image, width, height };
}

type Props = Omit<ComponentProps<typeof SizedCatalogImage>, 'photo'> & { image: string };

export function CatalogImage({ image, ...props }: Props) {
  return <SizedCatalogImage {...props} photo={catalogPhoto(image)} />;
}
