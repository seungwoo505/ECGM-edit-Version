import { findCategoryProduct, prepareProductDetail, productStaticParams } from '../../../../categoryData';

export const dynamic = 'force-static';
export const dynamicParams = false;

export function generateStaticParams() {
    return productStaticParams();
}

export async function GET(_request: Request, { params }: { params: Promise<{ category: string; slug: string }> }) {
    const { category, slug } = await params;
    const entry = findCategoryProduct(category, slug);
    if (!entry) return new Response(null, { status: 404 });
    return Response.json(prepareProductDetail(entry.product));
}
