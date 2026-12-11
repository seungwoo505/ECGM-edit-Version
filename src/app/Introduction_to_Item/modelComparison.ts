import type { ComparisonTable, Product } from './productData';
import { heatModelComparison, type HeatModelFormat } from './Heat_Cooker/modelComparison';

type DimensionsFormat = {
    kind: 'dimensions';
    shape?: 'round' | 'shelves';
    rowLabel?: '모델' | '크기' | '사용 인원' | '배식구 수' | false;
};

type MatrixField = { row: number; column: string; unit?: string; firstWord?: true };

type SlicerFormat = {
    kind: 'slicer';
    unit: 'mm' | 'inch';
    blade: number;
    thickness: number;
    weight: number;
};

export type ComparisonFormat = DimensionsFormat | SlicerFormat
    | { kind: 'heat'; format: HeatModelFormat }
    | { kind: 'matrix'; fields: MatrixField[] }
    | { kind: 'serving-counter' | 'powered-cabinet' | 'capacity' | 'table' }
    | { kind: 'explicit'; table: ComparisonTable };

function numberWithUnit(value: string, unit: string) {
    return Number.parseFloat(value.replaceAll(',', '')).toLocaleString('ko-KR') + unit;
}

function dimensions(models: string[][], { shape, rowLabel = '모델' }: Omit<DimensionsFormat, 'kind'>): ComparisonTable {
    const shelves = shape === 'shelves';
    const columns = shape === 'round' ? ['지름', '높이'] : ['제품 폭', '깊이', shelves ? '선반 구성' : '높이'];
    const rows = models.map(([model, size]) => {
        const formatted = size.replace(/^Ø/, '').split('*').map((part, index) => {
            if (index === 2 && shelves) return part.replace('(', ' · ').replace(')', '');
            const [length, note] = part.split('(');
            return numberWithUnit(length, ' mm') + (note ? ' (' + note : '');
        });
        return rowLabel === false ? formatted : [model, ...formatted];
    });
    return { columns: rowLabel === false ? columns : [rowLabel, ...columns], rows };
}

function matrixComparison(table: string[][], spans: number[][][], fields: MatrixField[], name: string): ComparisonTable {
    const values = fields.map(({ row, unit, firstWord }) => {
        const cells = table[row];
        const cellSpans = spans[row];
        if (!cells || cells.length !== cellSpans?.length) throw new Error('제품 비교 규격표의 셀 수 불일치: ' + name);
        // The first two cells label the row. Repeat only cells with a colspan.
        return cells.slice(2).flatMap((value, index) =>
            Array<string>(cellSpans[index + 2][0]).fill(value)
        ).map(value => {
            if (unit) return numberWithUnit(value, unit);
            return firstWord ? value.split(' ')[0] : value;
        });
    });
    const count = values[0]?.length;
    if (!count || values.some(column => column.length !== count)) {
        throw new Error('제품 비교 규격표의 모델 수 불일치: ' + name);
    }
    return {
        columns: fields.map(field => field.column),
        rows: values[0].map((_, index) => values.map(column => column[index])),
    };
}

function slicerComparison(models: string[][], format: SlicerFormat): ComparisonTable {
    const inch = format.unit === 'inch';
    const inchesToMm = (value: string) => (Number.parseFloat(value) * 25.4).toLocaleString('ko-KR') + ' mm';
    return {
        columns: ['모델', '절단 두께', '칼날 지름', '중량'],
        rows: models.map(row => {
            const thickness = row[format.thickness];
            const diameter = row[format.blade];
            return [
                row[0],
                inch ? '최대 ' + inchesToMm(thickness.split('~')[1]) : thickness.replace('mm', ' mm'),
                inch ? inchesToMm(diameter.replace('Dia ', '')) : diameter.replace('Ø', '').replace('㎜', ' mm'),
                row[format.weight].replaceAll('kg', ' kg'),
            ];
        }),
    };
}

export function productComparison({ name, specifications, spans, comparisonFormat: format }: Product): ComparisonTable | undefined {
    if (!format) return;
    if (format.kind === 'explicit') return format.table;
    if (!Array.isArray(specifications) || specifications.length < 2) {
        throw new Error('제품 비교 규격표 누락: ' + name);
    }
    const [header, ...models] = specifications;
    switch (format.kind) {
        case 'dimensions':
            return dimensions(models, format);
        case 'serving-counter':
            return dimensions(models.map(([size, wells]) => [wells, size]), { rowLabel: '배식구 수' });
        case 'heat':
            return heatModelComparison(models, format.format);
        case 'matrix':
            if (!spans?.length) throw new Error('제품 비교 규격표의 병합 정보 누락: ' + name);
            return matrixComparison(specifications, spans, format.fields, name);
        case 'slicer':
            return slicerComparison(models, format);
        case 'powered-cabinet':
            return {
                columns: ['모델', '외형 규격', '전원'],
                rows: models.map(([model, size, power]) => [
                    model, size.replaceAll('*', '×') + ' mm', power.replace('1P', '단상').replace('3P', '삼상').replace('V', ' V'),
                ]),
            };
        case 'capacity':
            return {
                columns: ['모델', '용량', '외형 규격'],
                rows: models.map(([model, capacity, size]) => [
                    model, capacity.replace('㎏', ' kg'), size.replace('*', '×') + ' mm',
                ]),
            };
        case 'table':
            return { columns: header, rows: models };
    }
}
