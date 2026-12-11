import type { ComparisonTable } from '../productData';

export type HeatModelFormat = 'range' | 'griddle' | 'gas-kettle' | 'steam-kettle';

export function gasModel(row: string[], kind: 'range' | 'griddle') {
    // The range table has a separate positions column. The griddle table spells it out.
    const burners = kind === 'range' ? parseInt(row[5], 10) : Number(row[3].match(/\(\s*(\d+)\s*개\s*\)/)?.[1]);
    if (!Number.isFinite(burners)) throw new Error('제품 화구 수 누락: ' + row[0]);
    return { width: parseInt(row[1], 10), burners, consumption: parseFloat(row[4]) };
}

export function kettleSize(row: string[], steam: boolean) {
    // The gas table combines litres and servings in the same cell.
    const servings = steam ? parseInt(row[2], 10) : Number(row[1].match(/\(\s*(\d+)\s*인용\s*\)/)?.[1]);
    if (!Number.isFinite(servings)) throw new Error('제품 급식 인원 누락: ' + row[0]);
    return { litres: parseInt(row[1], 10), servings };
}

export function heatModelComparison(models: string[][], kind: HeatModelFormat): ComparisonTable {
    if (kind === 'gas-kettle' || kind === 'steam-kettle') {
        const steam = kind === 'steam-kettle';
        return {
            columns: ['모델', '솥 용량', '급식 인원', steam ? '스팀 소비량' : '타입'],
            rows: models.map(row => {
                const { litres, servings } = kettleSize(row, steam);
                return [row[0], litres + ' L', servings + '명', steam ? parseFloat(row[3]) + ' kg/h' : row[2]];
            }),
        };
    }
    const range = kind === 'range';
    return {
        columns: ['모델', '제품 폭', range ? '화구 수' : '일자 버너', 'LNG 소비량'],
        rows: models.map(row => {
            const { width, burners, consumption } = gasModel(row, kind);
            return [row[0], width.toLocaleString('ko-KR') + ' mm', burners + (range ? '구' : '개'), consumption + ' kW'];
        }),
    };
}
