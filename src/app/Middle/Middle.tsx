import Link from 'next/link';
import { CatalogImage } from '@/components/CatalogImage';
import { productPath } from '../Introduction_to_Item/productRoutes';
import { featuredProducts } from './Product';
import './Middle.css';

export default function Middle() {
  return (
    <section className="home-products" aria-labelledby="home-products-title">
      <div className="home-products__inner">
        <header className="home-products__heading">
          <h2 id="home-products-title">주요 제품</h2>
          <Link href="/Introduction_to_Item" prefetch={false} className="home-products__all">전체 제품 보기 <span aria-hidden="true">→</span></Link>
        </header>
        <aside className="home-support" aria-label="고객상담 연락처">
          <h3>고객상담 · A/S</h3>
          <a className="home-support__phone" href="tel:032-578-3060">032-578-3060</a>
          <p>팩스 <span>032-567-3067</span></p>
        </aside>
        <ul className="home-products__list grid grid-cols-1 min-[360px]:grid-cols-2 lg:grid-cols-3">
          {featuredProducts.map(product => (
            <li key={product.name}>
              <Link className="home-product" prefetch={false}
                href={productPath(product.section, product.id)}>
                <div className="home-product__frame">
                  <CatalogImage image={product.image} alt="" loading="lazy"
                    sizes="(max-width: 359px) calc(80vw - 26px), (max-width: 639px) calc(40vw - 18px), (max-width: 900px) calc(37vw - 24px), (max-width: 1023px) 27vw, (max-width: 1263px) 18vw, 220px" />
                </div>
                <p className="home-product__category">{product.category}</p>
                <h3>{product.name}</h3>
                <p className="home-product__summary">{product.description}</p>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
