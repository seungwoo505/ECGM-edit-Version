'use client';

import { useState } from 'react';
import { SizedCatalogImage, type CatalogPhoto } from '@/components/SizedCatalogImage';

type Props = {
    name: string;
    photos: CatalogPhoto[];
    labels?: string[];
    priorityPhoto?: boolean;
    inDialog: boolean;
};

function photoSizes(photo: CatalogPhoto, inDialog: boolean) {
    const ratio = (photo.width / photo.height).toFixed(5);
    // Inside the 4:3 frame, 5% padding on every side and two borders
    // leave 90% of its width and 65% of its width as the image height.
    function paintedWidth(frame: string) {
        return `min(calc((${frame}) * 0.9 - 2px), calc(((${frame}) * 0.65 - 2px) * ${ratio}))`;
    }
    // Desktop's left column takes 36% after the body padding and column gap.
    const desktop = inDialog ? 'min(1024px, calc(100vw - 40px))' : 'min(1024px, 100vw)';
    return [
        ...(inDialog ? ['(max-width: 680px) ' + paintedWidth('100vw - 48px')] : []),
        '(max-width: 760px) ' + paintedWidth(inDialog ? '100vw - 72px' : '100vw - 32px'),
        paintedWidth(`(${desktop} - 80px) * 0.36`),
    ].join(', ');
}

export function ProductPhotoGallery({ name, photos, labels, priorityPhoto, inDialog }: Props) {
    const [selected, setSelected] = useState(0);
    const label = (index: number) => labels?.[index] ?? name + ' 사진 ' + (index + 1);
    return (
        <div className="catalog-gallery">
            <div className="catalog-gallery-main">
                <SizedCatalogImage photo={photos[selected]} kind="detail" alt={label(selected)}
                    sizes={photoSizes(photos[selected], inDialog)}
                    loading="eager" fetchPriority={selected === 0 ? 'high' : undefined}
                    preloadPhoto={priorityPhoto && selected === 0} />
            </div>
            {photos.length > 1 && <div className="catalog-thumbs" role="group" aria-label="제품 사진">
                {photos.map((photo, index) => <button type="button" key={photo.image}
                    aria-label={label(index)} aria-pressed={selected === index} onClick={() => setSelected(index)}>
                    <SizedCatalogImage photo={photo} kind="preview" sizes="50px" alt="" />
                </button>)}
            </div>}
        </div>
    );
}
