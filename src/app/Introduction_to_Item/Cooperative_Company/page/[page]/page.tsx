import { notFound } from 'next/navigation';
import { categoryMetadata } from '../../../catalogMetadata';
import { partnerPages } from '../../data';
import { PartnerCatalog } from '../../PartnerCatalog';

type Params = { page: string };

export const dynamicParams = false;

export function generateStaticParams() {
    return partnerPages.slice(1).map((_, index) => ({ page: String(index + 2) }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }) {
    return categoryMetadata('Cooperative_Company', Number((await params).page));
}

export default async function PartnerPage({ params }: { params: Promise<Params> }) {
    const initialPage = Number((await params).page) - 1;
    if (!Number.isInteger(initialPage) || initialPage < 1 || initialPage >= partnerPages.length) notFound();
    return <PartnerCatalog initialPage={initialPage} />;
}
