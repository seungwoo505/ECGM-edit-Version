import { catalogPhoto } from '@/components/CatalogImage';
import { partnerPages } from './data';
import { PartnerList } from './PartnerList';

const partners = partnerPages.map(page => page.map(({ name, photo, href }) => ({
    name, photo: catalogPhoto(photo), href,
})));

export function PartnerCatalog({ initialPage = 0 }: { initialPage?: number }) {
    return <PartnerList partners={partners} initialPage={initialPage} />;
}
