'use client'
import { useState } from 'react'
import { ProductCard } from '@/components/ProductCard'
import { PRODUCTS, CATEGORIES } from '@/data/products'
import { Search } from 'lucide-react'

export default function ProductsPage() {
  const [cat, setCat] = useState('Todos')
  const [search, setSearch] = useState('')
  const [sort, setSort] = useState('default')

  let list = PRODUCTS
    .filter(p => cat === 'Todos' || p.category === cat)
    .filter(p => p.name.toLowerCase().includes(search.toLowerCase()) ||
                 p.brand.toLowerCase().includes(search.toLowerCase()))

  if (sort === 'price-asc')  list = [...list].sort((a, b) => a.price - b.price)
  if (sort === 'price-desc') list = [...list].sort((a, b) => b.price - a.price)
  if (sort === 'rating')     list = [...list].sort((a, b) => b.rating - a.rating)

  return (
    <div className="min-h-screen bg-pbg">
      {/* Header */}
      <div className="bg-white border-b border-pborder px-4 sm:px-6 py-8">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-3xl font-black text-ptext mb-1">Produtos</h1>
          <p className="text-pmuted text-sm">{list.length} produtos encontrados</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        {/* Filters */}
        <div className="flex flex-col sm:flex-row gap-3 mb-8">
          {/* Search */}
          <div className="relative flex-1 max-w-sm">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-pmuted" />
            <input
              type="text"
              placeholder="Buscar produto ou marca..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="w-full pl-9 pr-4 py-2.5 text-sm bg-white border border-pborder rounded-xl outline-none focus:border-primary"
            />
          </div>

          {/* Sort */}
          <select
            value={sort}
            onChange={e => setSort(e.target.value)}
            className="px-4 py-2.5 text-sm bg-white border border-pborder rounded-xl outline-none focus:border-primary cursor-pointer"
          >
            <option value="default">Ordenar</option>
            <option value="price-asc">Menor preço</option>
            <option value="price-desc">Maior preço</option>
            <option value="rating">Melhor avaliado</option>
          </select>
        </div>

        {/* Category pills */}
        <div className="flex gap-2 flex-wrap mb-8">
          {CATEGORIES.map(c => (
            <button
              key={c}
              onClick={() => setCat(c)}
              className={`px-4 py-1.5 rounded-full text-sm font-bold transition-all ${
                cat === c
                  ? 'bg-primary text-white shadow-sm'
                  : 'bg-white border border-pborder text-pmuted hover:border-primary hover:text-primary'
              }`}
            >
              {c}
            </button>
          ))}
        </div>

        {/* Grid */}
        {list.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-4xl mb-3">🔍</p>
            <p className="font-bold text-ptext mb-1">Nenhum produto encontrado</p>
            <p className="text-sm text-pmuted">Tente outro termo ou categoria</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {list.map(p => <ProductCard key={p.id} product={p} />)}
          </div>
        )}
      </div>
    </div>
  )
}
