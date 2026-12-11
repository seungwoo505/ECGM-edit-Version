import { productPages, type ProductDefinition } from '../productData';

const imageRoot = '/image/7-가공기기류/';

// Blade sizes are printed in each vegetable cutter's gallery.
// The manufacturer also documents the 채고야 500 blades at
// https://foodcutter.co.kr/sub.asp?maincode=472&sub_sequence=492&sub_sub_sequence=501
const hmv = { model: 'HMV-200', size: 'W210*H620*D400', hourlyKg: 360, weightKg: 18 };
const chaegoya = {
    model: '채고야 500',
    power: '단상 220 V',
    julienne: '2.5 × 2.5 mm, 4 × 4 mm',
    sliceMm: [4, 6, 12],
    cubeMm: [10, 15, 28],
};
const mmOptions = (sizes: number[]) => sizes.join(' · ') + ' mm';
const sizeWithUnits = (size: string) => size.replaceAll('*', '×').replace(/㎜|mm/g, ' mm');
const processorColumns = ['모델', '규격', '처리능력', '제품중량'];

function cutterBladeSpecs({ sliceMm, cubeMm }: { sliceMm: number[]; cubeMm: number[] }): ProductDefinition['cardSpecs'] {
    return [['슬라이스 두께', mmOptions(sliceMm)], ['사각썰기 한 변', mmOptions(cubeMm)]];
}

type Mincer = {
    model: string;
    photo: string;
    size: string;
    motorW: number;
    hourlyKg: number;
    knifeMm: number;
    weightKg: number;
    description: string;
};

function mincer({ model, photo, size, motorW, hourlyKg, knifeMm, weightKg, description }: Mincer): ProductDefinition {
    return {
        id: `민서기 (${model})`,
        name: `민서기 (${model})`,
        photos: [imageRoot + photo],
        description,
        cardSpecs: [['처리 능력', hourlyKg + ' kg/h'], ['전기 용량', motorW.toLocaleString('ko-KR') + ' W']],
        comparisonFormat: {
            kind: 'explicit',
            table: { columns: processorColumns, rows: [[model, sizeWithUnits(size), hourlyKg + ' kg/h', weightKg + ' kg']] },
        },
        specifications: [[`모    델 : ${model}
    규    격 : ${size}
    전기사양 : 1Ø/ 3Ø, 220V/ 380V, ${motorW}W
    처리능력 : ${hourlyKg}Kg/h
    Diameter of Knife : Ø${knifeMm}㎜
    제품중량 : ${weightKg}KG`]],
    };
}

const peelerModels = [
    { model: 'HMP-20', size: 'Ø470*850mm', capacityKg: '15~20', motorKw: 0.4 },
    { model: 'HMP-30', size: 'Ø600*930mm', capacityKg: '25~30', motorKw: 0.75 },
];

const slicerDescription = `소시지, 햄, 가공육, 치즈, 생선, 정육등의 손쉬운 절단을 위해 디자인된 소형 고성능 햄슬라이서
    강력한 무소음의 단상, 삼상모터
    부식이 없고 인체에 무해한 최고급 알루미늄 재질인 7A를 사형주조로 사용
    강력한 기어구동 칼날 모터
    인체공학적 설계의 Chute 핸들
    사용온도 : 1℃ ~ 3℃`;

export const pages = productPages([
    [
        {
            id: '야채절단기 (HMV-200)',
            name: '야채절단기 (HMV-200)',
            photos: [imageRoot + '1-야채절단기HMV-200.png', imageRoot + '1-칼날구성.jpg'],
            galleryLabels: ['야채절단기 (HMV-200)', '칼날 구성'],
            description: `주방에서 다루는 야채를 요리에 쓰이는 용도에 따라 적당하게 가공하여 준다.
    다양한 칼날(기본7개)의 조합으로 여러가지 모양의 전처리가 가능하다.
    작동법이 간편하고 2중 안전장치로 안전성이 뛰어나다.
    원형투입구(Ø160)와 오이파이프 채용으로 감자, 양파등 둥근 야채와 오이, 대파등 가늘고 긴 야채도 원활히 작업가능하다.`,
            cardSpecs: cutterBladeSpecs({ sliceMm: [4, 6, 10], cubeMm: [15, 20] }),
            comparisonFormat: {
                kind: 'explicit',
                table: { columns: processorColumns, rows: [[hmv.model, sizeWithUnits(hmv.size), hmv.hourlyKg + ' kg/h 이상', hmv.weightKg + ' kg']] },
            },
            specifications: [[`모    델 : ${hmv.model.replace('-', ' -')}
    규    격 : ${hmv.size}
    전기사양 : 단상 220V 1/2HP, 400W
    처리능력 : ${hmv.hourlyKg}Kg/h 이상<br>제품중량 : ${hmv.weightKg}KG`]],
        },
        {
            id: '야채절단기 (채고야 500)',
            name: '야채절단기 (채고야 500)',
            photos: [imageRoot + '2-야채절단기채고야500.png', imageRoot + '2-칼날구성.jpg'],
            galleryLabels: ['야채절단기 (채고야 500)', '칼날 구성'],
            description: `주방에서 다루는 야채를 요리에 쓰이는 용도에 따라 적당하게 가공하여 준다.
    투입구가 넓어 작업성이 뛰어나다.
    2중의 안전장치 적용으로 안전성이 뛰어나다.
    야채절단기 최초로 어슷썰기가 적용되었다.(가이드파이프 별도구매)`,
            cardSpecs: cutterBladeSpecs(chaegoya),
            comparisonFormat: {
                kind: 'explicit',
                table: {
                    columns: ['모델', '전원', '채썰기'],
                    rows: [[chaegoya.model, chaegoya.power, sizeWithUnits(chaegoya.julienne)]],
                },
            },
            specifications: [[`모델 : ${chaegoya.model}
    전원 : ${chaegoya.power}
    슬라이스 두께 : ${mmOptions(chaegoya.sliceMm)}
    채썰기 : ${chaegoya.julienne}
    사각썰기 한 변 : ${mmOptions(chaegoya.cubeMm)}`]],
        },
        mincer({
            model: 'M-22S',
            photo: '3-민서기M-22S.png',
            size: '660*240*420mm',
            motorW: 750,
            hourlyKg: 300,
            knifeMm: 76,
            weightKg: 35,
            description: `고성능 중형 고급 모델
    최고급 알루미늄 재질의 컴팩트한 외형으로 협소한 장소에서도 작업 가능
    테이블타입으로 준 대형 수준의 처리 용량
    저소음, 강력한 직결식 감속기 채용
    고기와 접촉부 전체 스테인리스 스틸 사용
    탈착레버로 간단히 분리되는 헤드
    믹싱시 열발생이 없이 갈아지는 특수 설계
    PL법에 대비한 안전한 투입구 구조
    사용온도 : -2℃ ~ 2℃`,
        }),
        mincer({
            model: 'M-12S',
            photo: '4-민서기M-12S.png',
            size: '620×340×395㎜',
            motorW: 750,
            hourlyKg: 150,
            knifeMm: 69,
            weightKg: 27,
            description: `최소형 고성능 실용적인 모델
    컴팩트한 외형으로 협소한 장소에서도 작업 가능
    테이블타입으로 고성능 발휘
    저소음 초강력 감속기 채용
    고기와 접촉부 전체 스테인리스 스틸 사용
    탈착 레버로 간단히 분리되는 헤드부분
    믹싱시 열발생을 최소화한 특수설계로 갈아진 고기의 변색 방지
    PL법에 대비한 안전한 투입구 구조
    사용온도 : -2℃ ~ 2℃`,
        }),
        mincer({
            model: 'MN-22S',
            photo: '5-민서기MN-22S.png',
            size: '640×340×395㎜',
            motorW: 1100,
            hourlyKg: 300,
            knifeMm: 76,
            weightKg: 35,
            description: `작지만 강력한 파워와 고성능
    컴팩트한 외형으로 협소한 장소에서도 작업이 가능
    테이블타입으로 처리용량은 준 대형 수준
    저소음 강력한 감속기 채용 (1.5HP)
    고기와 접촉부 전체 스테인리스 스틸 사용
    헤드부분 탈착레버로 간단히 분리
    믹싱시 열발생이 없이 갈아지는 특수 설계
    PL법에 대비한 안전한 투입구 구조
    사용온도 : -2℃ ~ 2℃`,
        }),
        {
            id: '감자탈피기',
            name: '감자탈피기',
            photos: [imageRoot + '6-감자탈피기.png'],
            description: `빠르고 간편하게 감자등의 껍질을 제거(세척 및 탈피가 동시에 가능)
    균등한 탈피능력으로 손실을 최소화
    작업이 간편하여 누구나 손쉽게 사용할 수 있다.`,
            cardSpecs: [
                ['처리 용량', peelerModels.map(model => model.capacityKg).join(' / ') + ' kg'],
                ['전기 용량', peelerModels.map(model => model.motorKw).join(' / ') + ' kW'],
            ],
            comparisonFormat: {
                kind: 'explicit',
                table: {
                    columns: ['모델', '처리 용량', '전기 용량', '외형 규격'],
                    rows: peelerModels.map(({ model, size, motorKw, capacityKg }) =>
                        [model, capacityKg + ' kg', motorKw + ' kW', sizeWithUnits(size)]),
                },
            },
            specifications: [
                ['모델', '규격', '전기용량', '처리능력', '용도'],
                ...peelerModels.map(({ model, size, motorKw, capacityKg }) =>
                    [model, size, `1Ø, 220V, 1/2HP, ${motorKw}KW`, `${capacityKg}KG`, '감자,고구마,당근등']),
            ],
        },
        {
            id: '슬라이서 (HS 시리즈)',
            name: '슬라이서 (HS 시리즈)',
            photos: [imageRoot + '7-슬라이서HS-1N.png', imageRoot + '7.1-슬라이서HS-2N.png'],
            description: slicerDescription,
            cardSpecs: [['절단 두께', '0.1~20 mm'], ['칼날 지름', '283 · 300 mm']],
            comparisonFormat: { kind: 'slicer', unit: 'mm', blade: 4, thickness: 5, weight: 6 },
            specifications: [
                ['모 델', '규격', 'Motor', 'Capacity', 'Diameter of Knife', 'Slice Thickness', 'Net Weight'],
                ['HS-2N', '750*550*600', '1Ø/ 3Ø, 220V/380V, 560W', '45 slices/min', 'Ø300㎜', '0.1~20mm', '78kg'],
                ['HS-1N', '600*500*500', '1Ø/3Ø, 220V/380V, 400W', '45 slices/min', 'Ø300㎜', '0.1~20mm', '37kg'],
                ['HS-300', '780*580*760', '1Ø, 220V, 550W/850W', '45 slices/min', 'Ø283㎜', '0.1~20mm', '85kg/90kg'],
            ],
        },
        // Both GS models list a 1-inch slicing limit and a 12-inch blade.
        {
            id: '슬라이서 (GS 시리즈)',
            name: '슬라이서 (GS 시리즈)',
            photos: [imageRoot + '8-슬라이서GS-12A.png', imageRoot + '8.1-슬라이서GS-12M.png'],
            description: slicerDescription,
            cardSpecs: [['절단 두께', '최대 25.4 mm'], ['칼날 지름', '304.8 mm']],
            comparisonFormat: { kind: 'slicer', unit: 'inch', blade: 3, thickness: 4, weight: 5 },
            specifications: [
                ['모 델', '규격', 'Motor', 'Diameter of Knife', 'Slice Thickness', 'Net Weight'],
                ['GS-12A', '650*660*700mm', '1/2HP×1phx×AC115V×60㎐', 'Dia 12″', 'tissus thin~1″', '86.5kg'],
                ['GS-12M', '650*600*600mm', '1/2HP×1phx×AC115×60㎐', 'Dia 12″', 'tissus thin~1″ thick', '65kg'],
            ],
        },
    ],
]);
