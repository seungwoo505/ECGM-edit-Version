import { notFound } from 'next/navigation';
import { Catalog } from './Catalog';
import { categories } from './categoryData';
import { LegacyProductRedirect } from './LegacyProductRedirect';

export function CategoryCatalog({ category, initialPage = 0 }: { category: string; initialPage?: number }) {
    if (!Object.hasOwn(categories, category)) notFound();
    const { pages, ...settings } = categories[category];
    if (!Number.isInteger(initialPage) || initialPage < 0 || initialPage >= pages.length) notFound();
    const cards = pages.map(page => page.map(({ id, name, cardSpecs, gallery }) => ({
        id, name, cardSpecs, photo: gallery[0],
    })));
    return <>
        <LegacyProductRedirect category={category} pages={cards} />
        <Catalog category={category} pages={cards} initialPage={initialPage} {...settings} />
    </>;
}
