import { ProductImage } from '@/components/PhotoButtons'
import { getProducts } from '@/lib/site'

export const metadata = { title: 'Shop' }

export default async function ShopPage() {
  const products = await getProducts()
  return (
    <main className="page">
      <div className="wrap" id="shop">
        <h1 className="page-title">SHOP</h1>
        {!products.length ? (
          <p className="empty">New pieces coming soon.</p>
        ) : (
          <div className="shop-grid">
            {products.map((p) => (
              <article className="product" key={p.id}>
                <ProductImage images={p.images} name={p.name} />
                <div className="product__info">
                  <h2>{p.name}</h2>
                  <span>{p.price}</span>
                </div>
                {p.description && <p className="product__desc">{p.description}</p>}
                {p.soldOut ? (
                  <span className="buy is-off">Sold out</span>
                ) : p.stripeLink ? (
                  <a className="buy" href={p.stripeLink}>
                    Buy
                  </a>
                ) : (
                  <span className="buy is-off">Coming soon</span>
                )}
              </article>
            ))}
          </div>
        )}
      </div>
    </main>
  )
}
