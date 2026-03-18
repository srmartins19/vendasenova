import Link from 'next/link'
import { ProductCard } from '@/components/ProductCard'
import { PRODUCTS } from '@/data/products'

const featured = PRODUCTS.filter(p => p.featured)

export default function HomePage() {
  return (
    <div>
      {/* Hero */}
      <section className="bg-pdark text-white py-20 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <div className="inline-flex items-center gap-2 bg-primary/20 border border-primary/30 rounded-full px-4 py-1.5 text-sm font-bold text-primary mb-6">
              🚚 Frete grátis acima de R$ 299
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black leading-tight mb-6">
              Alimentos para{' '}
              <span className="text-primary">sua rotina</span>
            </h1>
            <p className="text-lg text-white/60 mb-8 max-w-md leading-relaxed">
              Snacks naturais, granolas e produtos wellness das melhores marcas.
              Sem conservantes artificiais. Entrega em todo o Brasil.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/products"
                className="bg-primary hover:bg-phover text-white font-bold px-8 py-3.5 rounded-xl transition-colors"
              >
                Ver produtos
              </Link>
              <Link
                href="/products?cat=Wellness"
                className="border border-white/20 hover:border-white text-white font-semibold px-8 py-3.5 rounded-xl transition-colors"
              >
                Wellness
              </Link>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 gap-4">
            {[
              { n: '11', l: 'marcas exclusivas' },
              { n: '191+', l: 'produtos ativos' },
              { n: '1961', l: 'fundação Agtal' },
              { n: 'BR+', l: 'exportação' },
            ].map(s => (
              <div key={s.l} className="bg-white/5 border border-white/10 rounded-2xl p-6">
                <p className="text-3xl font-black text-primary mb-1">{s.n}</p>
                <p className="text-sm text-white/50">{s.l}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured products */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
        <div className="flex items-end justify-between mb-8">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-primary mb-1">Destaques</p>
            <h2 className="text-3xl font-black text-ptext">Mais vendidos</h2>
          </div>
          <Link href="/products" className="text-sm font-bold text-primary hover:underline">
            Ver todos →
          </Link>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {featured.map(p => <ProductCard key={p.id} product={p} />)}
        </div>
      </section>

      {/* Brands */}
      <section className="bg-pbg border-y border-pborder py-12 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto text-center">
          <p className="text-xs font-bold uppercase tracking-widest text-pmuted mb-6">Nossas marcas</p>
          <div className="flex flex-wrap justify-center gap-4">
            {[
              { e: '🥜', n: 'Agtal' },
              { e: '🌿', n: 'Monama' },
              { e: '💪', n: '&joy' },
              { e: '🧃', n: 'Ki-Suco' },
              { e: '🍬', n: 'Assugrin' },
              { e: '✨', n: 'Gold' },
            ].map(b => (
              <div key={b.n} className="bg-white border border-pborder rounded-2xl px-6 py-4 flex items-center gap-3 hover:border-primary transition-colors">
                <span className="text-2xl">{b.e}</span>
                <span className="font-bold text-ptext">{b.n}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
        <div className="grid sm:grid-cols-3 gap-6">
          {[
            { icon: '🚚', title: 'Frete Grátis', desc: 'Nas compras acima de R$ 299 para todo o Brasil.' },
            { icon: '🔒', title: 'Compra Segura', desc: 'Pagamento criptografado. Seus dados protegidos.' },
            { icon: '↩️', title: 'Troca Fácil', desc: '7 dias para trocar ou devolver sem burocracia.' },
          ].map(b => (
            <div key={b.title} className="bg-plight border border-primary/20 rounded-2xl p-6 text-center">
              <div className="text-4xl mb-3">{b.icon}</div>
              <h3 className="font-bold text-ptext mb-1">{b.title}</h3>
              <p className="text-sm text-pmuted">{b.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Newsletter */}
      <section className="bg-primary py-16 px-4 sm:px-6">
        <div className="max-w-lg mx-auto text-center">
          <h2 className="text-2xl font-black text-white mb-2">Receba novidades e ofertas</h2>
          <p className="text-white/70 text-sm mb-6">Cadastre seu e-mail e fique por dentro das promoções.</p>
          <form action="/api/newsletter" method="post" className="flex gap-2">
            <input
              type="email"
              name="email"
              placeholder="seu@email.com"
              className="flex-1 px-4 py-3 rounded-xl text-sm outline-none text-ptext"
            />
            <button type="submit" className="bg-pdark text-white font-bold px-6 py-3 rounded-xl hover:bg-black transition-colors whitespace-nowrap">
              Cadastrar
            </button>
          </form>
        </div>
      </section>
    </div>
  )
}
