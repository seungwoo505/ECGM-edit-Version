import { productPages, type ProductDefinition } from '../productData';

const imageDirectory = '/image/5-세척기기류/';

type SheetField = 'form' | 'fuel' | 'length' | 'plateCapacity' | 'power' | 'model' | 'lpg' | 'lng' | 'tankCapacity';
type SheetRow = string[] | { key: SheetField; cells: string[] };
type SheetColumn = { field: SheetField; column: string; unit?: string; firstWord?: true };

function row(key: SheetField, ...cells: string[]): SheetRow {
    return { key, cells };
}

function modelSheet(source: SheetRow[]) {
    const positions = new Map<SheetField, number>();
    const specifications = source.map((entry, index) => {
        if (Array.isArray(entry)) return entry;
        if (positions.has(entry.key)) throw new Error('세척기 규격 항목 중복: ' + entry.key);
        positions.set(entry.key, index);
        return entry.cells;
    });
    function position(key: SheetField) {
        const index = positions.get(key);
        if (index === undefined) throw new Error('세척기 규격 항목 누락: ' + key);
        return index;
    }
    return {
        specifications,
        values: (field: SheetField) => specifications[position(field)],
        comparison: (columns: SheetColumn[]): ProductDefinition['comparisonFormat'] => ({
            kind: 'matrix',
            fields: columns.map(({ field, ...column }) => ({ ...column, row: position(field) })),
        }),
    };
}

// The first two cells label the row. Empty model cells are merged in the detail table.
function modelValues(row: string[], unit: string) {
    const values = row.slice(2).filter(cell => cell.trim()).map(cell => {
        const number = Number.parseFloat(cell);
        if (!Number.isFinite(number)) throw new Error('잘못된 세척기 규격: ' + cell);
        return number.toLocaleString('ko-KR');
    });
    return values.join(' · ') + unit;
}

type Washer = Omit<ProductDefinition, 'cardSpecs' | 'specifications' | 'comparisonFormat'> & {
    specifications: SheetRow[];
    variants?: 'fuel';
    hasPower?: true;
};

function conveyorWasher({ specifications, variants, hasPower, ...washer }: Washer): ProductDefinition {
    const sheet = modelSheet(specifications);
    const columns: SheetColumn[] = [
        variants === 'fuel' ? { field: 'fuel', column: '열원', firstWord: true } : { field: 'form', column: '형식' },
        { field: 'plateCapacity', column: '식판 세척량', unit: '장/시간' },
        { field: 'length', column: '본체 길이', unit: ' mm' },
    ];
    if (hasPower) columns.push({ field: 'power', column: '최대 소비전력', unit: ' kW' });
    return {
        ...washer,
        specifications: sheet.specifications,
        comparisonFormat: sheet.comparison(columns),
        cardSpecs: [
            ['식판 세척량', modelValues(sheet.values('plateCapacity'), '장/시간')],
            ['본체 길이', modelValues(sheet.values('length'), ' mm')],
        ],
    };
}

const flightSpans = [
    [[2, 2], [0, 0], [2, 1], [0, 0]],
    [[0, 0], [0, 0], [1, 1], [1, 1]],
    [[2, 1], [0, 0], [2, 1], [0, 0]],
    [[2, 1], [0, 0], [2, 1], [0, 0]],
    [[1, 4], [1, 1], [1, 1], [1, 1]],
    [[0, 0], [1, 1], [1, 1], [1, 1]],
    [[0, 0], [1, 1], [1, 1], [1, 1]],
    [[0, 0], [1, 1], [2, 1], [0, 0]],
    [[1, 4], [1, 1], [2, 1], [0, 0]],
    [[0, 0], [1, 1], [2, 1], [0, 0]],
    [[0, 0], [1, 1], [1, 1], [1, 1]],
    [[0, 0], [1, 1], [1, 1], [1, 1]],
    [[1, 2], [1, 1], [2, 1], [0, 0]],
    [[0, 0], [1, 1], [2, 1], [0, 0]],
];

type FlightWasher = {
    id: string;
    name: string;
    photo: string;
    form: string;
    dimensions: string;
    plateCapacity: string;
    power: [steam: string, gas: string];
    steam: string;
    unavailableFuelCell?: 'X' | ' ';
    conveyorSpeed: string;
};

function flightWasher({
    id, name, photo, form, dimensions, plateCapacity, power, steam,
    unavailableFuelCell = 'X', conveyorSpeed,
}: FlightWasher): ProductDefinition {
    return conveyorWasher({
        id,
        name,
        photos: [photo],
        variants: 'fuel',
        hasPower: true,
        specifications: [
            ['형식', '', form, ''],
            row('fuel', '', '', '스팀식 Steam type', '가스식 Gas type'),
            row('length', '규격', '', dimensions, ''),
            row('plateCapacity', '세척용량(식판 Meal plate/Hr)', '', plateCapacity, ''),
            row('power', '에너지소비량', '최대소비전력', ...power),
            ['', '스팀', steam, unavailableFuelCell],
            ['', '가스', unavailableFuelCell, '63,700㎉/Hr'],
            ['', '전기', '3상 220V/380V', ''],
            ['섭비사양', '급수', '15A', ''],
            ['', '배수', '50A', ''],
            ['', '스팀', '32A', 'X'],
            ['', '가스', 'X', '15A'],
            ['콘베어 사양', '속도', conveyorSpeed, ''],
            ['', '넓이', '630㎜', ''],
        ],
        spans: flightSpans,
    });
}

const doorWasher = { bowlsPerHour: 1500, washTankLitres: 33.5 };
const doorCapacity = doorWasher.bowlsPerHour.toLocaleString('ko-KR');

const boosterSheet = modelSheet([
    row('model', '모델', '', 'STB-3000', 'STB-4000', 'STB-5000'),
    ['규격', '', '380*586*670', '520*585*670', '840*585*670'],
    row('lpg', '가스소비량', 'LPG', '2.0㎏/H', '3.0㎏/H', '5.0㎏/H'),
    row('lng', '', 'LNG', '26,500㎉/H', '36,000㎉/H', '60,000㎉/H'),
    row('tankCapacity', '저탕량', '', '38ℓ', '50ℓ', '92ℓ'),
    ['중탕', '', '29㎏', '38㎏', '56㎏'],
    ['버너 FIN수', '', '15ea', '19ea', '38ea'],
    ['열교환기관수', '', '22ea', '33ea', ''],
    ['접속구경\n        Junction\n        caliber', '급수', '15A', '', ''],
    ['', '출탕', '25A', '', ''],
    ['', '가스', '15A', '', ''],
    ['전원', '', '220V / 60㎐ / 25W', '', ''],
    ['점화방식', '', '연속방전 자동점화방식', '', ''],
    ['배기방식', '', '자연배기방식', '', ''],
]);

export const pages = productPages([[
    {
        id: '도어타입세척기',
        name: '도어타입세척기',
        photos: [imageDirectory + '1-도어타입세척기.png'],
        description: `형    식 : 도어타입
    제품규격 : 650(W) * 650(L) * 1340(H)
    세척능력 : 중ㆍ소형 접시류 1,500~1,800Medium-size  dishes,small-size
    dishes:1,500~1,800units
    시 간 당 : 밥공기류 ${doorCapacity}개 Bowls:${doorCapacity} units
               유리컵 종류 2,000개 Glasses:2,000 units
    세척모터(단상) : 1KW/H
    헹굼모터(단상) : 96W/H
    전    압 : 220V * 단상 * 60HZ
    세척탱크용량/온도 : ${doorWasher.washTankLitres}ℓ/65℃~75℃(최고온도)Maximum temperature
    헹굼탱크용량/온도 : 32.5ℓ/80℃~95℃(최고온도)Maximum temperature
    최대사용전력 : 3.5~3.9KW/H`,
        cardSpecs: [['밥공기 세척량', doorCapacity + '개/시간'], ['세척 탱크', doorWasher.washTankLitres + ' L']],
        specifications: [],
        spans: [],
    },
    conveyorWasher({
        id: '랙콘베이어타입세척기',
        name: '랙콘베이어타입세척기',
        photos: [imageDirectory + '2-랙콘베아타입2개.png'],
        specifications: [
            row('form', '형식', '', '1탱크 일반형', '2탱크 일반형'),
            ['', '', '가스식,랙콘베어(Gas type)', ''],
            row('length', '규격', '', '1150(L)*675(W)*1560(H)', '1850(L)*675(W)*1560(H)'),
            row('plateCapacity', '세척용량(식판 Meal plate/Hr)', '', '150 EA/Er', '200 EA/Er'),
            ['세척조', '탱크용량(L*탱크수)', '100', '100(2)'],
            ['', '탱크히팅(㎉/H)', '5700', ''],
            ['', '펌프용량(L/MIN)', '950', ''],
            ['', '펌프압력(㎏/㎠)', '1.0', ''],
            ['', '펌프모타(㎾)', '1.5', '1.5 x 2'],
            ['헹굼조', '헹굼용량(L/H)', '720', ''],
            ['', '헹굼히팅(㎉/H)', '40000', ''],
            ['', '헹굼펌프(㎾)', '0.4', ''],
            ['구동모터(KW)', '', '0.2', ''],
            ['전기소모량(KW)-가스식(스팀식)', '', '7(3)', '8.5(4)'],
            ['물소모량(L/H)', '', '500', ''],
            ['스팀소모량(KG/H)', '', '88.4', ''],
            ['스팀관경(A)', '', '32', ''],
            ['급수관경(A)', '', '15', ''],
        ],
        spans: [
            [[2, 2], [0, 0], [1, 1], [1, 1]],
            [[0, 0], [0, 0], [2, 1], [0, 0]],
            [[2, 1], [0, 0], [1, 1], [1, 1]],
            [[2, 1], [0, 0], [1, 1], [1, 1]],
            [[1, 5], [1, 1], [1, 1], [1, 1]],
            [[0, 0], [1, 1], [2, 1], [0, 0]],
            [[0, 0], [1, 1], [2, 1], [0, 0]],
            [[0, 0], [1, 1], [2, 1], [0, 0]],
            [[0, 0], [1, 1], [1, 1], [1, 1]],
            [[1, 3], [1, 1], [2, 1], [0, 0]],
            [[0, 0], [1, 1], [2, 1], [0, 0]],
            [[0, 0], [1, 1], [2, 1], [0, 0]],
            [[2, 1], [0, 0], [2, 1], [0, 0]],
            [[2, 1], [0, 0], [1, 1], [1, 1]],
            [[2, 1], [0, 0], [2, 1], [0, 0]],
            [[2, 1], [0, 0], [2, 1], [0, 0]],
            [[2, 1], [0, 0], [2, 1], [0, 0]],
            [[2, 1], [0, 0], [2, 1], [0, 0]],
        ],
    }),
    flightWasher({
        id: '플라이트타입 1TANK 일반형',
        name: '플라이트타입 1TANK 일반형',
        photo: imageDirectory + '3-식기세척기1탱크.png',
        form: '1탱크 일반형',
        dimensions: '3625(L)*820(W)*1450(H)',
        plateCapacity: '900 EA/Er',
        power: ['3㎾', '9㎾'],
        steam: '140㎏/Hr',
        unavailableFuelCell: ' ',
        conveyorSpeed: '0.8m/min',
    }),
    flightWasher({
        id: '플라이트타입 1TANK 건조형',
        name: '플라이트타입 1TANK 건조형',
        photo: imageDirectory + '4-식기세척기1탱크드라이.png',
        form: '1탱크 건조형',
        dimensions: '4925(L)*820(W)*1830(H)',
        plateCapacity: '900 EA/Er',
        power: ['3㎾', '27㎾'],
        steam: '165㎏/Hr',
        conveyorSpeed: '0.8m/min',
    }),
    flightWasher({
        id: '플라이트타입 2TANK 일반형',
        name: '플라이트타입 2TANK 일반형',
        photo: imageDirectory + '5-식기세척기2탱크.png',
        form: '2탱크 일반형',
        dimensions: '4475(L)*820(W)*1450(H)',
        plateCapacity: '1140 EA/Er',
        power: ['4.9㎾', '11㎾'],
        steam: '149㎏/Hr',
        conveyorSpeed: '0.8m/min',
    }),
    flightWasher({
        id: '플라이트타입 2TANK 건조형',
        name: '플라이트타입 2TANK 건조형',
        photo: imageDirectory + '6-식기세척기2탱크드라이.png',
        form: '2탱크 건조형',
        dimensions: '5575(L)*820(W)*1830(H)',
        plateCapacity: '1140 EA/Er',
        power: ['5.3㎾', '30㎾'],
        steam: '180㎏/Hr',
        conveyorSpeed: '1.4m/min',
    }),
    flightWasher({
        id: '플라이트타입 3TANK 일반형',
        name: '플라이트타입 3TANK 일반형',
        photo: imageDirectory + '7-식기세척기3탱크.png',
        form: '3탱크 일반형',
        dimensions: '5325(L)*820(W)*1450(H)',
        plateCapacity: '1380 EA/Er',
        power: ['7㎾', '13㎾'],
        steam: '167㎏/Hr',
        conveyorSpeed: '2.6m/min',
    }),
    flightWasher({
        id: '플라이트타입 3TANK 건조형',
        name: '플라이트타입 3TANK 건조형',
        photo: imageDirectory + '8-식기세척기3탱크드라이.png',
        form: '3탱크 건조형',
        dimensions: '6625(L)*820(W)*1830(H)',
        plateCapacity: '2160 EA/Er',
        power: ['7.4㎾', '38㎾'],
        steam: '200㎏/Hr',
        conveyorSpeed: '2.6m/min',
    }),
], [
    conveyorWasher({
        id: '미니플라이트타입',
        name: '미니플라이트타입',
        hasPower: true,
        photos: [imageDirectory + '9-미니플라이트타입.png'],
        specifications: [
            row('form', '형식', '', '미니플라이트1탱크 일반형', '미니플라이트1탱크 건조형'),
            ['', '', '가스식 Gas type', ''],
            row('length', '규격', '', '2875(L)*700(W)*1450(H)', '3575(L)*700(W)*1830(H)'),
            row('plateCapacity', '세척용량(식판 Meal plate/Hr)', '', '900 EA/Er', ''),
            row('power', '에너지소비량', '최대소비전력', '7㎾', '19.5㎾'),
            ['', '가스', '48,000㎉/Hr', ''],
            ['', '전기', '3상 220V/380V', ''],
            ['섭비사양', '급수', '15A', ''],
            ['', '배수', '50A', ''],
            ['', '가스', '15A', ''],
            ['콘베어 사양', '속도', '0.8m/min', ''],
            ['', '넓이', '530㎜', ''],
        ],
        spans: [
            [[2, 2], [0, 0], [1, 1], [1, 1]],
            [[0, 0], [0, 0], [2, 1], [0, 0]],
            [[2, 1], [0, 0], [1, 1], [1, 1]],
            [[2, 1], [0, 0], [2, 1], [0, 0]],
            [[1, 3], [1, 1], [1, 1], [1, 1]],
            [[0, 0], [1, 1], [2, 1], [0, 0]],
            [[0, 0], [1, 1], [2, 1], [0, 0]],
            [[1, 3], [1, 1], [2, 1], [0, 0]],
            [[0, 0], [1, 1], [2, 1], [0, 0]],
            [[0, 0], [1, 1], [2, 1], [0, 0]],
            [[1, 2], [1, 1], [2, 1], [0, 0]],
            [[0, 0], [1, 1], [2, 1], [0, 0]],
        ],
    }),
    {
        id: '가스부스타',
        name: '가스부스타',
        photos: [imageDirectory + '10-가스부스타.png'],
        specifications: boosterSheet.specifications,
        comparisonFormat: boosterSheet.comparison([
            { field: 'model', column: '모델' },
            { field: 'tankCapacity', column: '저탕량', unit: ' L' },
            { field: 'lpg', column: 'LPG 소비량', unit: ' kg/h' },
            { field: 'lng', column: 'LNG 소비량', unit: ' kcal/h' },
        ]),
        cardSpecs: [
            ['저탕량', modelValues(boosterSheet.values('tankCapacity'), ' L')],
            ['LPG 소비량', modelValues(boosterSheet.values('lpg'), ' kg/h')],
        ],
        spans: [
            [[2, 1], [0, 0], [1, 1], [1, 1], [1, 1]],
            [[2, 1], [0, 0], [1, 1], [1, 1], [1, 1]],
            [[1, 2], [1, 1], [1, 1], [1, 1], [1, 1]],
            [[0, 0], [1, 1], [1, 1], [1, 1], [1, 1]],
            [[2, 1], [0, 0], [1, 1], [1, 1], [1, 1]],
            [[2, 1], [0, 0], [1, 1], [1, 1], [1, 1]],
            [[2, 1], [0, 0], [1, 1], [1, 1], [1, 1]],
            [[2, 1], [0, 0], [1, 1], [2, 1], [0, 0]],
            [[1, 3], [1, 1], [3, 1], [0, 0], [0, 0]],
            [[0, 0], [1, 1], [3, 1], [0, 0], [0, 0]],
            [[0, 0], [1, 1], [3, 1], [0, 0], [0, 0]],
            [[2, 1], [0, 0], [3, 1], [0, 0], [0, 0]],
            [[2, 1], [0, 0], [3, 1], [0, 0], [0, 0]],
            [[2, 1], [0, 0], [3, 1], [0, 0], [0, 0]],
        ],
    },
]]);
