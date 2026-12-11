import { categories, categoryProducts } from '../Introduction_to_Item/categoryData';
import { categoryPath } from '../Introduction_to_Item/productRoutes';

// Static hosts with query-aware routing can use this same table as npm start.
export const dynamic = 'force-static';

export function GET() {
    return Response.json(Object.fromEntries(Object.keys(categories).map(category => [
        categoryPath(category),
        Object.fromEntries(categoryProducts(category).map(({ product, slug }) => [
            product.id, categoryPath(category) + '/products/' + slug,
        ])),
    ])));
}
