import type { Metadata } from 'next';

export function pageMetadata(title: string, description: string): Metadata {
    return { title: `${title} | 억조종합기계(주)`, description };
}
