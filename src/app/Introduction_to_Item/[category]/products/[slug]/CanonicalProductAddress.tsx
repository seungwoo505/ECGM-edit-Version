'use client';

import { useEffect } from 'react';

// Query-aware hosts already returned the correct detail HTML. Normalize an
// old bookmark after hydration so it can't delay parsing the product content.
export function CanonicalProductAddress({ path }: { path: string }) {
    useEffect(() => {
        const url = new URL(window.location.href);
        if (!url.searchParams.has('item') || url.pathname.includes('/products/')) return;
        url.pathname = path;
        url.searchParams.delete('item');
        url.searchParams.delete('page');
        window.history.replaceState(window.history.state, '', url);
    }, [path]);
    return null;
}
