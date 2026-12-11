import { pages as general } from './General_Equipment/data';
import { pages as heat } from './Heat_Cooker/data';
import { pages as distribution } from './Distribution_Table__ConveyorSystem/data';
import { pages as refrigeration } from './Refrigerating_Appliances/data';
import { pages as cleaning } from './Cleaning_Equipment/data';
import { pages as disinfection } from './Disinfection_Equipment/data';
import { pages as processing } from './Food_Processing_Equipment/data';
import { pages as ventilation } from './Cold_and_Hot_Water_Basin__Exhaust_hood/data';
import { productComparison } from './modelComparison';
import type { Product, ProductDetail } from './productData';
import { productSlug } from './productRoutes';

type Category = { pages: Product[][]; pdfPage: number; legacy?: 'index' | 'page,index'; preloadPhotoIndex?: number };

export const categories: Record<string, Category> = {
    General_Equipment: { pages: general, pdfPage: 5, legacy: 'page,index', preloadPhotoIndex: 0 },
    Heat_Cooker: { pages: heat, pdfPage: 19, legacy: 'index', preloadPhotoIndex: 0 },
    Distribution_Table__ConveyorSystem: { pages: distribution, pdfPage: 37, legacy: 'index', preloadPhotoIndex: 0 },
    Refrigerating_Appliances: { pages: refrigeration, pdfPage: 45, preloadPhotoIndex: 0 },
    Cleaning_Equipment: { pages: cleaning, pdfPage: 57 },
    Disinfection_Equipment: { pages: disinfection, pdfPage: 65, legacy: 'index', preloadPhotoIndex: 0 },
    Food_Processing_Equipment: { pages: processing, pdfPage: 75, preloadPhotoIndex: 0 },
    Cold_and_Hot_Water_Basin__Exhaust_hood: { pages: ventilation, pdfPage: 99, legacy: 'index' },
};

const productsByCategory = new Map(Object.entries(categories).map(([category, { pages }]) => {
    const entries = new Map<string, { product: Product; page: number; slug: string }>();
    pages.forEach((group, page) => {
        for (const product of group) {
            const slug = productSlug(product.id);
            if (entries.has(slug)) throw new Error('제품 상세 주소 중복: ' + category);
            entries.set(slug, { product, page, slug });
        }
    });
    return [category, entries] as const;
}));

export function categoryProducts(category: string) {
    return Array.from(productsByCategory.get(category)?.values() ?? []);
}

export function findCategoryProduct(category: string, slug: string) {
    return productsByCategory.get(category)?.get(slug);
}

export function productStaticParams() {
    return Object.keys(categories).flatMap(category =>
        categoryProducts(category).map(({ slug }) => ({ category, slug })));
}

export function prepareProductDetail(product: Product): ProductDetail {
    const { comparisonFormat, ...detail } = product;
    return comparisonFormat ? { ...detail, comparison: productComparison(product) } : detail;
}
