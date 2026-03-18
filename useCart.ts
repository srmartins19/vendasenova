'use client'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { useState, use } from 'react'
import { ShoppingBag, Star, Minus, Plus, ChevronLeft, CheckCircle2 } from 'lucide-react'
import { PRODUCTS } from '@/data/products'
import { useCart, fmt } from '@/hooks/useCart'
import { ProductCard } from '@/components/ProductCard'

export default function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = use(params)
  const found = PRODUCTS.find(p => p.slug === slug)
  if (!found) notFound()
  const product = found!

  const { add } = useCart()
  const [qty, setQty] = useState(1)
  const [tab, setTab] = useState<'desc' | 'tags'>('desc')
  const [added, setAdded] = useState(false)

  const related = PRODUCTS.filter(p => p.category === product.category && p.id !== product.id).slice(0, 4)
  const discount = product.compareAtPrice
    ? Math.round((1 - product.price / product.compareAtPrice) * 100)
    : 0

  function handleAdd() {
    for (let i = 0; i < qty; i++) add(product)
    setAdded(true)
    setTimeout(() => setAdded(false), 2000)
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Breadcrumb */}
      <div className="bg-pbg border-b border-pborder px-4 sm:px-6 py-3">
        <div className="max-w-7xl mx-auto flex items-center gap-2 text-xs text-pmuted">
          <Link href="/" className="hover:text-primary transition-colors">Início</Link>
          <span>/</span>
          <Link href="/products" className="hover:text-primary transition-colors">Produtos</Link>
          <span>/</span>
          <span className="text-ptext font-semibold truncate max-w-xs">{product.name}</span>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 grid lg:grid-cols-2 gap-12 items-start">
        {/* Image */}
        <div className="bg-plight rounded-3xl flex items-center justify-center h-80 sm:h-96 relative border border-pborder">
          <span className="text-[120px]">{product.emoji}</span>
          {discount > 0 && (
            <span className="absolute top-4 left-4 bg-pdark text-white text-xs font-black px-3 py-1 rounded-xl">
              -{discount}%
            </span>
          )}
        </div>

        {/* Info */}
        <div>
          <div className="flex items-center gap-2 mb-2">
            <span className="text-xs font-bold uppercase tracking-widest text-pmuted">{product.brand}</span>
            <span className="text-xs text-pborder">•</span>
            <span className="text-xs text-pmuted">{product.category}</span>
          </div>

          <h1 className="text-3xl font-black text-ptext leading-tight mb-4">{product.name}</h1>

          {/* Rating */}
          <div className="flex items-center gap-2 mb-6">
            <div className="flex">
              {[1,2,3,4,5].map(i => (
                <Star key={i} className={`w-4 h-4 ${i <= Math.round(product.rating) ? 'fill-primary text-primary' : 'fill-pborder text-pborder'}`} />
              ))}
            </div>
            <span className="text-sm font-bold text-ptext">{product.rating}</span>
            <span className="text-sm text-pmuted">({product.reviewCount} avaliações)</span>
          </div>

          {/* Price */}
          <div className="bg-plight border border-primary/20 rounded-2xl p-5 mb-6">
            <div className="flex items-baseline gap-3">
              <span className="text-4xl font-black text-primary">R$ {fmt(product.price)}</span>
              {product.compareAtPrice && (
                <span className="text-base text-pmuted line-through">R$ {fmt(product.compareAtPrice)}</span>
              )}
            </div>
            {discount > 0 && (
              <p className="text-xs text-green-700 font-bold mt-1">
                Economia de R$ {fmt(product.compareAtPrice! - product.price)}
              </p>
            )}
          </div>

          {/* Qty + Add */}
          <div className="flex gap-3 mb-4">
            <div className="flex items-center border border-pborder rounded-xl overflow-hidden bg-white">
              <button onClick={() => setQty(q => Math.max(1, q - 1))} className="w-11 h-12 flex items-center justify-center hover:bg-pbg text-pmuted">
                <Minus className="w-4 h-4" />
              </button>
              <span className="w-10 text-center font-bold text-ptext">{qty}</span>
              <button onClick={() => setQty(q => q + 1)} className="w-11 h-12 flex items-center justify-center hover:bg-pbg text-pmuted">
                <Plus className="w-4 h-4" />
              </button>
            </div>
            <button
              onClick={handleAdd}
              className={`flex-1 flex items-center justify-center gap-2 font-bold py-3 rounded-xl transition-all ${
                added
                  ? 'bg-green-500 text-white'
                  : 'bg-primary hover:bg-phover text-white'
              }`}
            >
              {added ? <><CheckCircle2 className="w-5 h-5" /> Adicionado!</> : <><ShoppingBag className="w-5 h-5" /> Adicionar ao carrinho</>}
            </button>
          </div>

          {/* Guarantees */}
          <div className="flex flex-wrap gap-4 text-xs text-pmuted mb-6">
            <span>🚚 Frete grátis acima R$ 299</span>
            <span>🔒 Compra segura</span>
            <span>↩️ 7 dias para devolver</span>
          </div>

          {/* Tags */}
          <div className="flex flex-wrap gap-2">
            {product.tags.map(t => (
              <span key={t} className="text-xs font-bold bg-pbg border border-pborder text-pmuted px-3 py-1 rounded-full">
                {t}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="border-t border-pborder">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex border-b border-pborder">
            {(['desc', 'tags'] as const).map(t => (
              <button
                key={t}
                onClick={() => setTab(t)}
                className={`px-5 py-4 text-sm font-semibold border-b-2 -mb-px transition-all ${
                  tab === t ? 'border-primary text-primary' : 'border-transparent text-pmuted hover:text-ptext'
                }`}
              >
                {t === 'desc' ? 'Descrição' : 'Características'}
              </button>
            ))}
          </div>
          <div className="py-8 max-w-2xl">
            {tab === 'desc' && <p className="text-sm text-ptext/70 leading-relaxed">{product.description}</p>}
            {tab === 'tags' && (
              <div className="flex flex-wrap gap-2">
                {product.tags.map(t => (
                  <span key={t} className="bg-plight border border-primary/20 text-primary text-xs font-bold px-4 py-2 rounded-full">
                    {t}
                  </span>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Related */}
      {related.length > 0 && (
        <section className="bg-pbg border-t border-pborder py-12 px-4 sm:px-6">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-2xl font-black text-ptext mb-6">Você também pode gostar</h2>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {related.map(p => <ProductCard key={p.id} product={p} />)}
            </div>
          </div>
        </section>
      )}

      {/* Back link */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6">
        <Link href="/products" className="inline-flex items-center gap-1.5 text-sm text-pmuted hover:text-primary transition-colors">
          <ChevronLeft className="w-4 h-4" /> Voltar para produtos
        </Link>
      </div>
    </div>
  )
}
