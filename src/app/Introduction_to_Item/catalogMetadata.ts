import { productCategories } from '../Bar/navigation';
import { pageMetadata } from '../siteMetadata';
import type { Product } from './productData';

const categoryDescriptions: Record<string, string> = {
    General_Equipment: '작업대, 세정대, 주방 운반차 등 업소용 일반기기의 사진과 모델별 규격을 확인하세요.',
    Heat_Cooker: '가스렌지, 부침기, 회전식 국솥 등 열조리기기의 사진과 모델별 규격을 확인하세요.',
    Distribution_Table__ConveyorSystem: '밥배식대, 자율배식대와 배식·퇴식용 컨베이어시스템의 사진과 사양을 확인하세요.',
    Refrigerating_Appliances: '냉동냉장고, 냉장테이블, 제과쇼케이스와 냉동창고의 용량 및 사양을 확인하세요.',
    Cleaning_Equipment: '도어형, 랙 컨베이어형, 플라이트형 식기세척기와 가스 부스타의 모델별 사양을 확인하세요.',
    Disinfection_Equipment: '전기식기소독고, 페달식 손세정대와 HACCP 소독기기의 사진 및 사양을 확인하세요.',
    Food_Processing_Equipment: '야채절단기, 민서기, 감자탈피기와 슬라이서의 사진 및 모델별 사양을 확인하세요.',
    Cold_and_Hot_Water_Basin__Exhaust_hood: '취반기기, 냉온음수대, 배기후드와 주방환기 모듈 천장시스템의 사양을 확인하세요.',
    Other_Equipment: '종합 카탈로그에서 병원기기와 기타 주방용품의 사진과 사양을 확인하세요.',
    Cooperative_Company: '억조종합기계의 주방기기 협력사를 살펴보고 각 협력사 웹사이트를 방문할 수 있습니다.',
};

export function categoryMetadata(category: string, page = 1) {
    const label = productCategories.find(([slug]) => slug === category)?.[1];
    const description = categoryDescriptions[category];
    if (!label || !description) return {};
    const title = page > 1 ? `${label} ${page}페이지` : label;
    return pageMetadata(title, page > 1 ? `${title} 목록입니다. ${description}` : description);
}

export function productMetadata({ id, name, cardSpecs }: Product) {
    const variant = /^냉동냉장고-([123])$/.exec(id)?.[1];
    const title = variant ? `${name}-${variant}` : name;
    const specs = cardSpecs.map(([label, value]) => `${label} ${value}`).join(' · ');
    return pageMetadata(title, `${title} 제품 사양입니다. ${specs}`);
}
