import { CategoryCatalog } from '../../../CategoryCatalog';
import { categories } from '../../../categoryData';
import { categoryMetadata } from '../../../catalogMetadata';

type Params = { category: string; page: string };

export const dynamicParams = false;

export function generateStaticParams() {
    return Object.entries(categories).flatMap(([category, { pages }]) =>
        pages.slice(1).map((_, index) => ({ category, page: String(index + 2) })));
}

export async function generateMetadata({ params }: { params: Promise<Params> }) {
    const { category, page } = await params;
    return categoryMetadata(category, Number(page));
}

export default async function ProductListPage({ params }: { params: Promise<Params> }) {
    const { category, page } = await params;
    return <CategoryCatalog category={category} initialPage={Number(page) - 1} />;
}
