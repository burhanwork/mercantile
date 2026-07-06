import { CATEGORIES, PRODUCTS } from '../data/mock'
import type { Category } from '../data/mock'
import { ProductCard } from '../components/ProductCard'

interface HomeScreenProps {
  activeCategory: Category
  savedIds: string[]
  cartCount: number
  onCategoryChange: (category: Category) => void
  onOpenProduct: (id: string) => void
  onToggleSave: (id: string) => void
  onOpenCart: () => void
}

export function HomeScreen({
  activeCategory,
  savedIds,
  cartCount,
  onCategoryChange,
  onOpenProduct,
  onToggleSave,
  onOpenCart,
}: HomeScreenProps) {
  const visible = PRODUCTS.filter(
    (product) => activeCategory === 'New in' || product.category === activeCategory,
  )

  return (
    <div className="screen pad">
      <div className="brandrow">
        <div className="brand">Mercantile</div>
        <button type="button" className="iconbtn" aria-label="Open bag" onClick={onOpenCart}>
          🛍
          {cartCount > 0 && <span className="bag-count">{cartCount}</span>}
        </button>
      </div>
      <div className="search">🔍 <span>Search coats, loafers, totes…</span></div>

      <div className="cats" role="tablist" aria-label="Categories">
        {CATEGORIES.map((category) => (
          <button
            key={category}
            type="button"
            role="tab"
            aria-selected={activeCategory === category}
            className={`cat${activeCategory === category ? ' active' : ''}`}
            onClick={() => onCategoryChange(category)}
          >
            {category}
          </button>
        ))}
      </div>

      <button type="button" className="hero" onClick={() => onCategoryChange('New in')}>
        <div className="kicker">SEASONAL EDIT</div>
        <h2>Autumn Edit</h2>
        <p>Layered wool &amp; suede — up to 30% off</p>
        <span className="shop">Shop the edit →</span>
        <div className="em">🍂</div>
      </button>

      <div className="grid">
        {visible.length === 0 ? (
          <div className="empty">Nothing here yet — check back soon.</div>
        ) : (
          visible.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              saved={savedIds.includes(product.id)}
              onOpen={onOpenProduct}
              onToggleSave={onToggleSave}
            />
          ))
        )}
      </div>
    </div>
  )
}
