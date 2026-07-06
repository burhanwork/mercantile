import type { Product } from '../data/mock'
import { formatPrice } from '../data/mock'

interface ProductCardProps {
  product: Product
  saved: boolean
  onOpen: (id: string) => void
  onToggleSave: (id: string) => void
}

export function ProductCard({ product, saved, onOpen, onToggleSave }: ProductCardProps) {
  return (
    <button
      type="button"
      className="pcard"
      onClick={() => onOpen(product.id)}
      aria-label={`View ${product.name}`}
    >
      <div className={`pimg ${product.swatch}`}>
        {product.emoji}
        <span
          className={`heart${saved ? ' on' : ''}`}
          role="button"
          tabIndex={0}
          aria-label={saved ? 'Remove from saved' : 'Save item'}
          onClick={(event) => {
            event.stopPropagation()
            onToggleSave(product.id)
          }}
        >
          {saved ? '♥' : '♡'}
        </span>
      </div>
      <div className="pbody">
        <b>{product.name}</b>
        <div className="prow">
          <span className="pprice">{formatPrice(product.price)}</span>
          <span className="prate">
            <span className="star">★</span> {product.rating}
          </span>
        </div>
      </div>
    </button>
  )
}
