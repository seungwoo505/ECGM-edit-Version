import { office } from '@/app/Direction/office';
import { catalogFile } from './catalogPresentation';
import type { ProductDetail } from './productData';
import { ProductPhotoGallery } from './ProductPhotoGallery';
import styles from './productDetail.module.css';

function Specifications({ product }: { product: ProductDetail }) {
    const { specifications, spans } = product;
    if (!specifications?.length) return null;
    if (typeof specifications === 'string' || (specifications.length === 1 && specifications[0].length === 1)) {
        const text = typeof specifications === 'string' ? specifications : specifications[0][0];
        return <p className="catalog-prose">{text.replace(/<br\s*\/?\s*>/gi, '\n')}</p>;
    }
    return (
        <div className="catalog-table-scroll" role="region" aria-label={product.name + ' 모델 규격'} tabIndex={0}>
            <table aria-label={product.name + ' 모델 규격'}>
                {!spans && <thead><tr>{specifications[0].map((cell, index) => <th key={index} scope="col">{cell}</th>)}</tr></thead>}
                <tbody>{(spans ? specifications : specifications.slice(1)).map((row, rowIndex) => (
                    <tr key={rowIndex}>{row.map((cell, colIndex) => {
                        const [colSpan, rowSpan] = spans?.[rowIndex]?.[colIndex] ?? [1, 1];
                        if (!rowSpan || !colSpan) return null;
                        const Cell = colIndex === 0 ? 'th' : 'td';
                        return <Cell key={colIndex} scope={colIndex === 0 ? 'row' : undefined} colSpan={colSpan} rowSpan={rowSpan}>{cell}</Cell>;
                    })}</tr>
                ))}</tbody>
            </table>
        </div>
    );
}

type Props = {
    product: ProductDetail;
    pdfPage: number;
    priorityPhoto?: boolean;
    sectionHeading?: 'h2' | 'h3';
    inDialog?: boolean;
};

export function ProductDetailContent({ product, pdfPage, priorityPhoto, sectionHeading: Heading = 'h3', inDialog = false }: Props) {
    const { comparison } = product;
    const comparisonTitle = comparison?.columns[0].includes('모델') ? '모델별 비교' : '규격 비교';
    const hasSpecs = Boolean(product.specifications?.length);
    return (
        <div className={styles.detail}>
            <div className={styles.summary}>
                <dl aria-label="주요 규격">
                    {product.cardSpecs.map(([label, value]) => (
                        <div key={label}><dt>{label}</dt><dd>{value}</dd></div>
                    ))}
                </dl>
                <a className={`catalog-contact ${styles.phone}`} href={`tel:${office.phone}`}>
                    전화 상담 <span>{office.phone}</span>
                </a>
            </div>
            <div className={`${styles.body} ${comparison || hasSpecs ? '' : styles.custom}`}>
                {(comparison || hasSpecs) && <div className={styles.models}>
                    {comparison && <section aria-labelledby="product-comparison-title">
                        <Heading id="product-comparison-title">{comparison.rows.length === 1 ? '제품 규격' : comparisonTitle}</Heading>
                        <table className={styles.table} role="table" aria-labelledby="product-comparison-title">
                            <thead role="rowgroup"><tr role="row">
                                {comparison.columns.map(label => <th key={label} scope="col" role="columnheader">{label}</th>)}
                            </tr></thead>
                            <tbody role="rowgroup">{comparison.rows.map(([model, ...values], rowIndex) => (
                                <tr key={model + rowIndex} role="row">
                                    <th scope="row" role="rowheader">
                                        {!comparison.columns[0].includes('모델') && <span className={styles.mobileLabel} aria-hidden="true">{comparison.columns[0]} </span>}
                                        {model}
                                    </th>
                                    {values.map((value, index) => <td key={comparison.columns[index + 1]} role="cell">
                                        <span className={styles.mobileLabel} aria-hidden="true">{comparison.columns[index + 1]} </span>{value}
                                    </td>)}
                                </tr>
                            ))}</tbody>
                        </table>
                    </section>}
                    {hasSpecs && <details className={styles.fullSpecs}>
                        <summary>전체 규격 보기</summary>
                        <Specifications product={product} />
                    </details>}
                </div>}
                <div className={styles.gallery}>
                    <ProductPhotoGallery key={product.id} name={product.name} photos={product.gallery}
                        labels={product.galleryLabels} priorityPhoto={priorityPhoto} inDialog={inDialog} />
                </div>
                <div className={styles.description}>
                    {product.description && <section>
                        <Heading>제품 설명</Heading>
                        <p className="catalog-prose">{product.description}</p>
                    </section>}
                    <div className="catalog-detail-actions">
                        <a className="catalog-doc" href={catalogFile + '#page=' + pdfPage} target="_blank" rel="noreferrer">카탈로그 보기 ↗</a>
                        {product.document && <a className="catalog-doc" href={product.document.href} target="_blank" rel="noreferrer">{product.document.label} ↗</a>}
                    </div>
                </div>
            </div>
        </div>
    );
}
