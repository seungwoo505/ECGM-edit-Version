import { CatalogImage } from '@/components/CatalogImage';
import { categoryMetadata } from '../catalogMetadata';
import { catalogFile } from '../catalogPresentation';
import { hospital, etc } from './ItemBox';

export const metadata = categoryMetadata('Other_Equipment');

const documents = [
    { label: '병원기기', photo: hospital, page: 107 },
    { label: '기타 주방용품', photo: etc, page: 83 },
];

// The document cards use the same 13% media padding as the product grid,
// but switch from one column on phones to two columns on wider screens.
const documentSizes = '(max-width: 680px) calc(74vw - 26px), (max-width: 767px) calc(74vw - 38px), (max-width: 930px) calc(37vw - 26px), (max-width: 1264px) calc(35.52vw - 109px), 336px';

export default function OtherEquipment() {
    return (
        <ul className="catalog-document-grid grid grid-cols-1 gap-5 md:grid-cols-2" aria-label="제품 카탈로그">
            {documents.map((document, index) => (
                <li key={document.page}><a className="catalog-card" href={catalogFile + '#page=' + document.page}
                    target="_blank" rel="noreferrer">
                    <span className="catalog-card-media aspect-square"><CatalogImage image={document.photo} alt="" sizes={documentSizes}
                        preloadPhoto={index === 0} loading={index === 0 ? 'eager' : 'lazy'}
                        fetchPriority={index === 0 ? 'high' : undefined} /></span>
                    <span className="catalog-card-title">{document.label}<span aria-hidden="true">↗</span></span>
                    <span className="catalog-card-copy">카탈로그 {document.page}쪽</span>
                </a></li>
            ))}
        </ul>
    );
}
