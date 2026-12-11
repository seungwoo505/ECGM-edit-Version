import type { ProductCard } from './productData';
import { productPath } from './productRoutes';

// On file-only hosts the query string is invisible to the static exporter.
// Run while the category HTML is parsed, before its list needs to hydrate.
export function LegacyProductRedirect({ category, pages }: { category: string; pages: ProductCard[][] }) {
    const links = pages.flat().map(({ id }) => [id, productPath(category, id)]);
    const entries = JSON.stringify(links).replaceAll('<', '\\u003c');
    const script = `(() => {
        const url = new URL(location.href);
        const item = url.searchParams.get('item');
        if (!item) return;
        const path = new Map(${entries}).get(item);
        if (!path) return;
        url.pathname = path;
        url.searchParams.delete('item');
        url.searchParams.delete('page');
        location.replace(url.href);
    })();`;
    return <script id="legacy-product-redirect" dangerouslySetInnerHTML={{ __html: script }} />;
}
