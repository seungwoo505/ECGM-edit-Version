import { preload } from 'react-dom';

const base = '/optimized/construction-overview-';
const compact = '(max-width: 480px)';
const sizes = '(max-width: 600px) calc(100vw - 32px), (max-width: 1264px) calc(100vw - 64px), 1200px';
const candidates = (format: string) => [800, 1280, 1920].map(width => `${base}${width}.${format} ${width}w`).join(', ');

export function ConstructionCover() {
    const smallAvif = base + '400.avif';
    const wideAvif = candidates('avif');
    preload(smallAvif, { as: 'image', type: 'image/avif', media: compact, fetchPriority: 'high' });
    preload(base + '1280.avif', {
        as: 'image', type: 'image/avif', media: '(width > 480px)', fetchPriority: 'high',
        imageSrcSet: wideAvif, imageSizes: sizes,
    });
    return (
        <picture>
            <source media={compact} type="image/avif" srcSet={smallAvif} />
            <source media={compact} type="image/webp" srcSet={base + '400.webp'} />
            <source type="image/avif" srcSet={wideAvif} sizes={sizes} />
            <img src={base + '1280.webp'} srcSet={candidates('webp')} sizes={sizes}
                width={1280} height={405} alt="" loading="eager" fetchPriority="high" decoding="sync" />
        </picture>
    );
}
