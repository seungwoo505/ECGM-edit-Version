import { catalogPhoto } from '@/components/CatalogImage';
import { PhotoGallery } from '../../AboutUs/_components/PhotoGallery';
import { pageMetadata } from '../../siteMetadata';
import { ConstructionCover } from './ConstructionCover';

export const metadata = pageMetadata('시공사진', '업소용 주방 시공 사례를 조리 공간, 세척 공간과 배식 공간으로 나누어 사진으로 확인하세요.');

const spaces = ['조리 공간', '세척 공간', '배식 공간'] as const;
const [cook, wash, serve] = spaces;
const photos: { file: string; label: string; space?: (typeof spaces)[number] }[] = [
    { file: '시공사진1.jpg', label: '중앙 조리대와 후드', space: cook },
    { file: '시공사진2.jpg', label: '작업대와 조리 설비', space: cook },
    { file: '시공사진3.jpg', label: '중앙 작업 공간', space: cook },
    { file: '시공사진4.jpg', label: '회전식 국솥', space: cook },
    { file: '시공사진5.jpg', label: '벽면 조리대', space: cook },
    { file: '시공사진6.jpg', label: '대형 냉장고' },
    { file: '시공사진7.jpg', label: '세척 공간', space: wash },
    { file: '시공사진8.jpg', label: '냉장 보관 설비' },
    { file: '시공사진9.jpg', label: '배식대', space: serve },
    { file: '시공사진10.jpg', label: '싱크대와 작업대', space: wash },
    { file: '시공사진11.jpg', label: '배식 카운터', space: serve },
    { file: '시공사진12.jpg', label: '조리실 작업대', space: cook },
    { file: '시공사진13.jpg', label: '조리실 냉장 설비' },
    { file: '시공사진14.jpg', label: '연속 배치한 국솥', space: cook },
    { file: '시공사진15.jpg', label: '선반형 작업대' },
    { file: '시공사진16.jpg', label: '국솥 조리 구역', space: cook },
    { file: '시공사진17.jpg', label: '세척 라인', space: wash },
    { file: '시공사진18.jpg', label: '오븐 조리 설비', space: cook },
    { file: '시공사진19.jpg', label: '식기 배식대', space: serve },
    { file: '시공사진20.jpg', label: '벽면 조리기기', space: cook },
    { file: '시공사진21.jpg', label: '배식 창구', space: serve },
    { file: '시공사진22.jpg', label: '음료 디스펜서', space: serve },
    { file: '시공사진23.jpg', label: '개방형 작업대' },
    { file: '시공사진24.jpg', label: '레인지와 후드', space: cook },
    { file: '시공사진25.JPG', label: '싱크 작업대', space: wash },
    { file: '시공사진26.JPG', label: '국솥과 배수로', space: cook },
    { file: '시공사진27.jpg', label: '조리대와 트레이', space: cook },
    { file: '시공사진28.JPG', label: '조리실 중앙 설비' },
    { file: '시공사진29.JPG', label: '작업대와 식기 선반' },
    { file: '시공사진30.jpg', label: '국솥 설치 현장', space: cook },
    { file: '시공사진31.jpg', label: '주방 전경' },
    { file: '시공사진32.jpg', label: '조리실 기기 배치', space: cook },
    { file: '시공사진33.jpg', label: '조리·보온 설비', space: cook },
    { file: '시공사진34.jpg', label: '이동식 작업대' },
    { file: '시공사진35.jpg', label: '스테인리스 작업대' },
    { file: '시공사진36.jpg', label: '세척 싱크대', space: wash },
    { file: '시공사진37.jpg', label: '배식 라인', space: serve },
    { file: '시공사진38.jpg', label: '조리기기 연결부', space: cook },
    { file: '시공사진39.JPG', label: '집기와 배식 설비', space: serve },
    { file: '시공사진40.jpg', label: '수전이 있는 작업대', space: wash },
    { file: '시공사진41.jpg', label: '조리 구역과 싱크대', space: cook },
    { file: '시공사진42.jpg', label: '조리기기 배치', space: cook },
    { file: '시공사진43.jpg', label: '작업대 하부 선반' },
    { file: '시공사진44.jpg', label: '식기 정리 설비' },
    { file: '시공사진45.jpg', label: '조리실 설비 전경' },
    { file: '시공사진46.jpg', label: '배식 창구와 카운터', space: serve },
    { file: '시공사진47.jpg', label: '칸막이형 배식대', space: serve },
    { file: '시공사진48.jpg', label: '주방 작업 동선' },
    { file: '시공사진49.jpg', label: '작업대와 상부 선반' },
    { file: '시공사진50.jpg', label: '주방 가열 설비', space: cook },
    { file: '시공사진51.jpg', label: '음식 진열대', space: serve },
    { file: '시공사진52.jpg', label: '중앙 배식 카운터', space: serve },
    { file: '시공사진53.jpg', label: '조리대와 벽면 후드', space: cook },
    { file: '시공사진54.jpg', label: '조리실 선반과 기기' },
    { file: '시공사진55.jpg', label: '천장 배기후드', space: cook },
    { file: '시공사진56.jpg', label: '벽면 세척 작업대', space: wash },
    { file: '시공사진57.jpg', label: '국솥 조리실', space: cook },
    { file: '시공사진58.jpg', label: '세척대와 수전', space: wash },
    { file: '시공사진59.jpg', label: '스테인리스 싱크대', space: wash },
    { file: '시공사진60.jpg', label: '보관 설비와 작업대' },
    { file: '시공사진61.jpg', label: '국솥 배치', space: cook },
    { file: '시공사진62.jpg', label: '배식 서비스 창구', space: serve },
    { file: '시공사진63.jpg', label: '중앙 조리 카운터', space: cook },
    { file: '시공사진64.jpg', label: '배식대와 식기 보관함', space: serve },
    { file: '시공사진65.JPG', label: '음수·보관 설비' },
    { file: '시공사진66.jpg', label: '후드가 있는 배식 구역', space: serve },
    { file: '시공사진67.JPG', label: '보관 기기' },
    { file: '시공사진68.jpeg', label: '배식 카운터 하부', space: serve },
    { file: '시공사진69.jpeg', label: '주방 세척 설비', space: wash },
    { file: '시공사진70.jpg', label: '후드와 조리대', space: cook },
    { file: '시공사진71.jpg', label: '주방 기기 설치' },
    { file: '시공사진72.jpg', label: '조리실 환기 설비', space: cook },
];

const directory = '/image/시공사진/';
const items = photos.map(({ file, label, space }) => ({ label, space, ...catalogPhoto(directory + file) }));

export default function ConstructionPhotos() {
    const overview = items.find(item => item.image === directory + '시공사진31.jpg');
    if (!overview) throw new Error('시공사진 대표 이미지 정보가 없습니다.');
    return <PhotoGallery items={items} pageSize={12} label="시공사진"
        collection={{ spaces, featured: overview, cover: <ConstructionCover /> }} />;
}
