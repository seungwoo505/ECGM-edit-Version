import { catalogPhoto } from '@/components/CatalogImage';
import type { CatalogPhoto } from '@/components/SizedCatalogImage';
import type { ComparisonFormat } from './modelComparison';

type Spec = [label: string, value: string];
export type CardSpecs = [Spec, Spec];
export type ComparisonTable = { columns: string[]; rows: string[][] };

export type Product = {
    id: string;
    name: string;
    gallery: CatalogPhoto[];
    description: string;
    cardSpecs: CardSpecs;
    comparisonFormat?: ComparisonFormat;
    specifications?: string | string[][];
    spans?: number[][][];
    document?: { label: string; href: string };
    galleryLabels?: string[];
};

export type ProductCard = Pick<Product, 'id' | 'name' | 'cardSpecs'> & { photo: CatalogPhoto };
export type ProductDetail = Omit<Product, 'comparisonFormat'> & { comparison?: ComparisonTable };

// Product IDs are public URL keys. Change the display name independently.
export type ProductDefinition = Omit<Product, 'gallery' | 'description'> & {
    photos: [string, ...string[]];
    description?: string;
};

export function productPages(pages: ProductDefinition[][]): Product[][] {
    return pages.map(page => page.map(({ id, name, photos, description, ...details }) => ({
        id,
        name,
        gallery: photos.map(catalogPhoto),
        description: description ?? '',
        ...details,
    })));
}
