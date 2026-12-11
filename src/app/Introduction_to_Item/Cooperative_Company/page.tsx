import { categoryMetadata } from '../catalogMetadata';
import { PartnerCatalog } from './PartnerCatalog';

export const metadata = categoryMetadata('Cooperative_Company');

export default function Partners() {
    return <PartnerCatalog />;
}
