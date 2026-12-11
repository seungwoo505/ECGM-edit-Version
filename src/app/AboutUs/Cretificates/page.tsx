import { catalogPhoto } from '@/components/CatalogImage';
import { PhotoGallery } from '../_components/PhotoGallery';
import { pageMetadata } from '../../siteMetadata';

export const metadata = pageMetadata('인증서 및 수상', '억조종합기계의 사업 등록증, 품질경영 인증, 특허·상표, 표창 자료를 확인하세요.');

const categories = ['등록·인증', '특허·상표', '표창·기타'] as const;
const [registration, patent, other] = categories;

const documents = ([
    ['사업자등록증', '1-사업자등록증.jpg', registration],
    ['공장등록증', '2-공장등록증.jpg', registration],
    ['한국상업용조리기계조합등록증', '3-한국상업용조리기계조합등록증.jpg', registration],
    ['품질경영시스템인증서', '4-품질경영시스템인증서.jpg', registration],
    ['중소기업확인서', '5-중소기업확인서.jpg', registration],
    ['벤처기업확인서', '6-벤처기업확인서.jpg', registration],
    ['가스용품제조사업허가증', '7-가스용품제조사업허가증.jpg', registration],
    ['완성검사증명서', '8-완성검사증명서-2020.jpg', registration],
    ['건설업등록증(기계설비시공업)', '9-건설업등록증(기계설비시공업).jpg', registration],
    ['건설업등록증(가스시설시공업)', '10-건설업등록증(가스시설시공업).jpg', registration],
    ['여성기업확인서', '11-여성기업확인서.jpg', registration],
    ['기술혁신이노비즈확인서', '12-기술혁신이노비즈확인서.jpg', registration],
    ['기업은행패밀리기업', '13-기업은행패밀리기업-2019.jpg', other],
    ['무역업고유번호부여증', '14-무역업고유번호.jpg', registration],
    ['상표등록증(0632952)', '15-상표등록증0632952.jpg', patent],
    ['상표등록증(40-0655940)', '16-상표등록증0655940.jpg', patent],
    ['특허증(전동회전식 솥)', '17-특허0822754.jpg', patent],
    ['표창장(한국조리기계공업협동조합)', '18-표창장-2007.jpg', other],
    ['표창장(특허청장)', '19-표창장-2008.jpg', other],
    ['표창장(중소기업진흥공단)', '20-표창장-2009.jpg', other],
    ['표창장(지식경제부장관)', '21-표창장-2010.jpg', other],
    ['표창장(인천광역시서구청장)', '22-표창장-2011.jpg', other],
    ['표창장(중소기업경영자협의회)', '23-표창장-2012.jpg', other],
    ['감사장(2005)', '24-감사장-2005.jpg', other],
    ['수료증(2008)', '25-수료증-2008.jpg', other],
    ['수료증(2009)', '26-수료증-2009.jpg', other],
    ['위촉장(2005)', '27-위촉장-2005.jpg', other],
    ['위촉장(2011)', '28-위촉장-2011.jpg', other],
    ['회원증(중소기업경영자협의회)', '29-회원증-2009.jpg', other],
] as const).map(([label, file, category]) => ({ label, category, ...catalogPhoto('/image/인증서/' + file) }));

export default function Certificates() {
    return <PhotoGallery items={documents} pageSize={16} label="인증서 및 수상" documentCategories={categories} />;
}
