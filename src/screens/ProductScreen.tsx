import { useState } from 'react'
import type { Product } from '../data/mock'
import { formatPrice } from '../data/mock'

interface ProductScreenProps {
  product: Product
  saved: boolean
  onBack: () => void
  onToggleSave: (id: string) => void
  onAddToBag: (product: Product, size: string, color: string) => void
}

type AccordionKey = 'details' | 'shipping'

const ACCORDION_COPY: Record<AccordionKey, { title: string; body: string }> = {
  details: {
    title: 'Details',
    body: 'Tailored from a mid-weight wool blend with a half-canvas front and horn buttons. Fully lined, made to layer over knitwear.',
  },
  shipping: {
    title: 'Shipping & returns',
    body: 'Free standard delivery in 3–5 working days. Easy 30-day returns on unworn items with tags attached.',
  },
}

export function ProductScreen({
  product,
  saved,
  onBack,
  onToggleSave,
  onAddToBag,
}: ProductScreenProps) {
  const [size, setSize] = useState(product.sizes[1] ?? product.sizes[0])
  const [colorIndex, setColorIndex] = useState(0)
  const [openAccordion, setOpenAccordion] = useState<AccordionKey | null>(null)

  const selectedColor = product.colors[colorIndex]

  function toggleAccordion(key: AccordionKey) {
    setOpenAccordion((current) => (current === key ? null : key))
  }

  return (
    <div className="screen">
      <div className="navrow">
        <button type="button" className="backbtn" aria-label="Go back" onClick={onBack}>
          ‹
        </button>
        <button
          type="button"
          className="iconbtn"
          aria-label={saved ? 'Remove from saved' : 'Save item'}
          onClick={() => onToggleSave(product.id)}
        >
          {saved ? '♥' : '♡'}
        </button>
      </div>

      <div className={`bigimg ${product.swatch}`}>
        {product.emoji}
        <div className="pgdots">
          <i className="on" />
          <i />
          <i />
          <i />
        </div>
      </div>

      <div className="pad">
        <div className="pd-head">
          <div>
            <h2>{product.detailName}</h2>
            <div className="sub">
              {product.subtitle} · <span style={{ color: '#C9922E' }}>★</span> {product.rating} (
              {product.reviews} reviews)
            </div>
          </div>
          <div className="pd-price">{formatPrice(product.price)}</div>
        </div>

        <div className="lbl">SIZE</div>
        <div className="sizes">
          {product.sizes.map((option) => (
            <button
              key={option}
              type="button"
              className={`size${size === option ? ' active' : ''}`}
              aria-pressed={size === option}
              onClick={() => setSize(option)}
            >
              {option}
            </button>
          ))}
        </div>

        <div className="lbl">COLOR</div>
        <div className="colors">
          {product.colors.map((color, index) => (
            <button
              key={color.name}
              type="button"
              className={`cdot${colorIndex === index ? ' on' : ''}`}
              style={{ background: color.hex }}
              aria-label={color.name}
              aria-pressed={colorIndex === index}
              onClick={() => setColorIndex(index)}
            />
          ))}
        </div>
      </div>

      <button
        type="button"
        className="cta"
        onClick={() => onAddToBag(product, size, selectedColor.name)}
      >
        Add to bag · {formatPrice(product.price)}
      </button>

      <div className="accordion">
        {(Object.keys(ACCORDION_COPY) as AccordionKey[]).map((key) => (
          <div key={key}>
            <button type="button" className="acc-row" onClick={() => toggleAccordion(key)}>
              <span>{ACCORDION_COPY[key].title}</span>
              <span>{openAccordion === key ? '－' : '＋'}</span>
            </button>
            {openAccordion === key && <div className="acc-body">{ACCORDION_COPY[key].body}</div>}
          </div>
        ))}
      </div>
    </div>
  )
}
