// An ID may contain Korean text, spaces, slashes or ampersands. Its route must
// also stay the same when models are reordered or moved to another list page.
export function productSlug(id: string) {
    let hash = 2166136261;
    for (let i = 0; i < id.length; i++) {
        hash = Math.imul(hash ^ id.charCodeAt(i), 16777619);
    }
    return 'p-' + (hash >>> 0).toString(36);
}

export function categoryPath(category: string, page = 0) {
    return '/Introduction_to_Item/' + category + (page > 0 ? '/page/' + (page + 1) : '');
}

export function productPath(category: string, id: string) {
    return categoryPath(category) + '/products/' + productSlug(id);
}
