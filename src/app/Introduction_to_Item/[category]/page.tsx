import { CategoryCatalog } from '../CategoryCatalog';
import { categories } from '../categoryData';
import { categoryMetadata } from '../catalogMetadata';

export const dynamicParams = false;
export const generateStaticParams = () => Object.keys(categories).map(category => ({ category }));

export async function generateMetadata({ params }: { params: Promise<{ category: string }> }) {
    return categoryMetadata((await params).category);
}

export default async function CategoryPage({ params }: { params: Promise<{ category: string }> }) {
    const { category } = await params;
    return <CategoryCatalog category={category} />;
}
