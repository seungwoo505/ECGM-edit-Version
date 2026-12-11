import { productPages, type ProductDefinition } from '../productData';

const imageRoot = '/image/4-냉장기기류/';

type UprightRefrigerator = { id: string; photo: string; capacity: number; width: number };
function uprightRefrigerator({ id, photo, capacity, width }: UprightRefrigerator): ProductDefinition {
    return {
        id,
        name: '냉동냉장고',
        photos: [imageRoot + photo],
        description: '냉동, 냉장식품인 어류, 육류, 야채류등을 변질되지 않고 보관하는데 사용한다.',
        cardSpecs: [
            ['전체 용량', `${capacity.toLocaleString('ko-KR')} L`],
            ['제품 폭', `${width.toLocaleString('ko-KR')} mm`],
        ],
        specifications: `전체용량 : ${capacity}L
    본    체 : 고급 스테인리스 강판
    외부크기 : ${width} x 800 x 1900(mm)
    단열방식 : 고밀도 경질 폴리우레탄
    제어방식 : 디지털
    편리한 수납형 병꽂이
    이동식 코팅선반
    고효율 LED고내등
    환경친화 신냉매
    열림고정 & 자동닫힘도어, 알람경보기능
    고강도캐스터 및 레벨링 스크류
    권장온도범위 : 냉장 0℃ ~ +5℃ / 냉동 -20℃ ~ -15℃`,
    };
}

function temperatureControl(control: '디지털' | '아날로그'): ProductDefinition['cardSpecs'] {
    return [['권장 냉장 온도', '0~5 ℃'], ['온도 조절', control]];
}

const analogTableSpecifications = `고급 스테인리스 강판
    실용적인 메탈코팅 적용
    단열방식 : 고밀도 경질 폴리우레탄
    효율적인 아날로그 온도조절 컨트롤러
    강력 스마트 쿨링시스템
    환경친화 신냉매
    코팅선반
    튼튼한 일체형 손잡이
    권장온도범위 : 냉장 0℃ ~ +5℃`;

export const pages = productPages([
    [
        uprightRefrigerator({ id: '냉동냉장고-1', photo: '1-냉동냉장고.png', capacity: 1106, width: 1260 }),
        uprightRefrigerator({ id: '냉동냉장고-2', photo: '2-냉동냉장고.png', capacity: 1106, width: 1260 }),
        uprightRefrigerator({ id: '냉동냉장고-3', photo: '3-냉동냉장고.png', capacity: 1699, width: 1900 }),
        {
            id: '냉장테이블',
            name: '냉장테이블',
            photos: [imageRoot + '4-냉장테이블.png'],
            description: `조리시 저온 상태로 신선하게 식자재를 보관하면서 필요시 소량의 사용량
    만큼 쓸수 있으며 상부 일반 작업대 역할을 할 수 있다.`,
            cardSpecs: temperatureControl('디지털'),
            specifications: `본    체 : 고급 스테인리스 강판
    단열방식 : 고밀도 경질 폴리우레탄
    제어방식 : 디지털
    강력 스마트 쿨링시스템
    환경친화 신냉매
    열림고정 & 자동닫힘도어
    코팅선반
    튼튼한 일체형 손잡이
    권장온도범위 : 냉장 0℃ ~ +5℃`,
        },
        {
            id: '서랍식냉장테이블',
            name: '서랍식냉장테이블',
            photos: [imageRoot + '5-서랍식냉장테이블.png'],
            description: `조리시 저온 상태로  신선하게 식자재를 보관하면서 필요시 소량의 사용량
    만큼 쓸수 있으며 상부 일반 작업대 역할을 할 수 있다.`,
            cardSpecs: temperatureControl('디지털'),
            specifications: `본    체 : 고급 스테인리스 강판
    단열방식 : 고밀도 경질 폴리우레탄
    제어방식 : 디지털
    강력 스마트 쿨링시스템
    환경친화 신냉매
    열림고정 & 자동닫힘도어
    코팅선반
    튼튼한 일체형 손잡이
    서랍내부 받드 적용
    권장온도범위 : 냉장 0℃ ~ +5℃`,
        },
        {
            id: '받드냉장테이블',
            name: '받드냉장테이블',
            photos: [imageRoot + '6-받드냉장테이블.png'],
            cardSpecs: temperatureControl('아날로그'),
            specifications: analogTableSpecifications,
        },
        {
            id: '토핑냉장테이블',
            name: '토핑냉장테이블',
            photos: [imageRoot + '7-토핑냉장테이블.png'],
            cardSpecs: temperatureControl('아날로그'),
            specifications: analogTableSpecifications,
        },
        {
            id: '사각제과쇼케이스',
            name: '사각제과쇼케이스',
            photos: [imageRoot + '8-사각제과쇼케이스.png', imageRoot + '8.1-곡면제과쇼케이스.png'],
            cardSpecs: [['권장 냉장 온도', '5~8 ℃'], ['형태', '사각 · 곡면']],
            specifications: `제어방식 : 디지털
    전    원 : AC 220V / 60Hz
    사각 또는 곡면 타입 선택
    세련된 디자인으로 매장 분위기 UP
    패어유리 채용
    권장온도범위 : 냉장 5℃ ~ +8℃`,
        },
    ],
    [
        {
            id: '음료냉장고',
            name: '음료냉장고',
            photos: [imageRoot + '9-음료냉장고.png'],
            cardSpecs: [['제품 폭', '650 mm'], ['전원', 'AC 220 V · 60 Hz']],
            specifications: `재    질 : 냉연,아연도금 칼라강판
    외부크기 : 650 x 580 x 1890 (mm)
    권장온도범위 : 냉장 -15℃ ~ -10℃
    전    원 : AC 220V / 60Hz
    효율적인 아날로그 온도조절 콘트롤러
    간접냉각 강력 쿨링 시스템
    환경 친화 신냉매
    강력쿨링시스템
    냉연칼라강판 도어프레임
    메탈 탭 적용
    조명스위치
    3중 페어 글라스
    고효율 LED고내등
    고강도 캐스터`,
        },
        {
            id: '냉동창고',
            name: '냉동창고',
            photos: [
                imageRoot + '10-냉동창고.jpg',
                imageRoot + '10.1-냉동창고.jpg',
                imageRoot + '10.2-냉동창고.jpg',
                imageRoot + '10.3-냉동창고.jpg',
            ],
            description: '사람이 출입하여 많은양의 조리용 재료를 장시간 변질없이 신선도를 유지하여 저온저장할수 있다.',
            cardSpecs: [['제작 방식', '주문 제작'], ['출입 방식', '워크인 · 롤인']],
            specifications: `주문제작
    조립식 판넬로 제작하며 단열효과가 좋은 우레탄재질로 한다.
    재질을 자유롭게 선택
    WALK-IN TYPE / ROLL-IN TYPE 선택`,
        },
    ],
]);
