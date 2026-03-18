'use client'
import { useState } from 'react'
import Link from 'next/link'
import { ChevronLeft, CheckCircle2, Copy, ShieldCheck } from 'lucide-react'
import { useCart, cartTotals, fmt } from '@/hooks/useCart'

type Step = 1 | 2 | 3 | 4
type Pay  = 'pix' | 'card' | 'boleto'

// ── Inline helpers ────────────────────────────────────────────
function Label({ children }: { children: React.ReactNode }) {
  return <label className="block text-[10px] font-bold uppercase tracking-widest text-pmuted mb-1.5">{children}</label>
}
const inputCls = "w-full border border-pborder rounded-xl px-4 py-2.5 text-sm bg-white outline-none focus:border-primary transition-colors"

function Field({ label, ...p }: { label: string } & React.InputHTMLAttributes<HTMLInputElement>) {
  return <div><Label>{label}</Label><input className={inputCls} {...p} /></div>
}

function Btn({ children, loading, full, ghost, disabled, ...p }:
  { children: React.ReactNode; loading?: boolean; full?: boolean; ghost?: boolean } &
  React.ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      className={`inline-flex items-center justify-center gap-2 font-bold py-3 px-6 rounded-xl transition-all disabled:opacity-40 ${
        full ? 'w-full' : ''
      } ${
        ghost
          ? 'border border-pborder text-ptext hover:border-primary hover:text-primary'
          : 'bg-primary hover:bg-phover text-white'
      }`}
      disabled={disabled || loading}
      {...p}
    >
      {loading && (
        <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24" fill="none">
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
        </svg>
      )}
      {children}
    </button>
  )
}

function Steps({ current }: { current: Step }) {
  return (
    <div className="flex items-center gap-0 mb-8">
      {['Dados', 'Endereço', 'Pagamento'].map((label, i) => {
        const n = (i + 1) as 1 | 2 | 3
        const done   = current > n
        const active = current === n
        return (
          <div key={label} className="flex items-center">
            <div className="flex flex-col items-center">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-black border-2 transition-all ${
                done   ? 'bg-green-500 border-green-500 text-white' :
                active ? 'bg-primary border-primary text-white' :
                         'bg-white border-pborder text-pmuted'
              }`}>
                {done ? <CheckCircle2 className="w-4 h-4" /> : n}
              </div>
              <span className={`text-[10px] mt-1 font-bold ${active ? 'text-primary' : done ? 'text-green-600' : 'text-pmuted'}`}>
                {label}
              </span>
            </div>
            {i < 2 && <div className={`h-0.5 w-14 sm:w-20 mx-1 mb-4 ${done ? 'bg-green-400' : 'bg-pborder'}`} />}
          </div>
        )
      })}
    </div>
  )
}

// ── Main component ────────────────────────────────────────────
export default function CheckoutPage() {
  const { items, clear } = useCart()
  const { subtotal, shipping, total } = cartTotals(items)

  const [step,    setStep]    = useState<Step>(1)
  const [pay,     setPay]     = useState<Pay>('pix')
  const [loading, setLoading] = useState(false)
  const [orderId, setOrderId] = useState('')
  const [copied,  setCopied]  = useState(false)

  // Form fields
  const [nome,   setNome]   = useState('')
  const [email,  setEmail]  = useState('')
  const [tel,    setTel]    = useState('')
  const [cpf,    setCpf]    = useState('')
  const [cep,    setCep]    = useState('')
  const [rua,    setRua]    = useState('')
  const [num,    setNum]    = useState('')
  const [cidade, setCidade] = useState('')
  const [estado, setEstado] = useState('')
  const [cNum,   setCNum]   = useState('')
  const [cNome,  setCNome]  = useState('')
  const [cExp,   setCExp]   = useState('')
  const [cCvv,   setCCvv]   = useState('')

  const pixCode = orderId ? `00020126330014br.gov.bcb.pix01${orderId.length}${orderId}5204000053039865404${total.toFixed(2)}5802BR59ENOVA6009SAOPAULO6304FFFF` : ''

  async function lookupCep(v: string) {
    const c = v.replace(/\D/g, '')
    if (c.length !== 8) return
    try {
      const d = await (await fetch(`https://viacep.com.br/ws/${c}/json/`)).json()
      if (!d.erro) { setRua(d.logradouro || ''); setCidade(d.localidade || ''); setEstado(d.uf || '') }
    } catch {}
  }

  async function finalize() {
    setLoading(true)
    await new Promise(r => setTimeout(r, 1600))
    const id = 'EF' + Date.now().toString(36).toUpperCase().slice(-8)
    setOrderId(id)
    clear()
    setStep(4)
    setLoading(false)
  }

  function copyPix() {
    navigator.clipboard.writeText(pixCode).then(() => {
      setCopied(true); setTimeout(() => setCopied(false), 2000)
    })
  }

  if (items.length === 0 && step !== 4) {
    return (
      <div className="max-w-sm mx-auto px-4 py-24 text-center">
        <p className="text-5xl mb-4">🛒</p>
        <h2 className="text-2xl font-black text-ptext mb-2">Carrinho vazio</h2>
        <p className="text-sm text-pmuted mb-6">Adicione produtos antes de finalizar.</p>
        <Link href="/products" className="inline-block bg-primary text-white font-bold px-6 py-3 rounded-xl hover:bg-phover transition-colors">
          Ver produtos
        </Link>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-pbg">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8 grid lg:grid-cols-[1fr_340px] gap-8 items-start">

        {/* ── LEFT: form ── */}
        <div>
          <Link href="/" className="inline-flex items-center gap-1.5 text-xs text-pmuted hover:text-primary mb-6 transition-colors">
            <ChevronLeft className="w-3.5 h-3.5" /> Voltar à loja
          </Link>

          {step < 4 && <Steps current={step} />}

          {/* STEP 1 */}
          {step === 1 && (
            <div className="bg-white border border-pborder rounded-2xl p-6">
              <h2 className="font-black text-lg text-ptext mb-5">Dados pessoais</h2>
              <div className="grid gap-4">
                <Field label="Nome completo *" value={nome} onChange={e => setNome(e.target.value)} placeholder="Maria da Silva" />
                <div className="grid sm:grid-cols-2 gap-4">
                  <Field label="E-mail *" type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="maria@email.com" />
                  <Field label="Telefone *" value={tel} onChange={e => setTel(e.target.value)} placeholder="(11) 99999-9999" />
                </div>
                <Field label="CPF *" value={cpf} onChange={e => setCpf(e.target.value)} placeholder="000.000.000-00" />
              </div>
              <Btn full className="mt-5" disabled={!nome || !email || !tel || !cpf} onClick={() => setStep(2)}>
                Continuar →
              </Btn>
            </div>
          )}

          {/* STEP 2 */}
          {step === 2 && (
            <div className="bg-white border border-pborder rounded-2xl p-6">
              <h2 className="font-black text-lg text-ptext mb-5">Endereço de entrega</h2>
              <div className="grid gap-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <Label>CEP *</Label>
                    <input className={inputCls} value={cep}
                      onChange={e => { setCep(e.target.value); lookupCep(e.target.value) }}
                      placeholder="00000-000" />
                  </div>
                  <Field label="Número *" value={num} onChange={e => setNum(e.target.value)} placeholder="123" />
                </div>
                <Field label="Rua *" value={rua} onChange={e => setRua(e.target.value)} placeholder="Rua das Flores" />
                <div className="grid sm:grid-cols-2 gap-4">
                  <Field label="Cidade *" value={cidade} onChange={e => setCidade(e.target.value)} placeholder="São Paulo" />
                  <Field label="Estado *" value={estado} onChange={e => setEstado(e.target.value)} placeholder="SP" maxLength={2} />
                </div>
              </div>
              <div className="flex gap-3 mt-5">
                <Btn ghost onClick={() => setStep(1)}>← Voltar</Btn>
                <Btn full disabled={!cep || !rua || !num || !cidade || !estado} onClick={() => setStep(3)}>Continuar →</Btn>
              </div>
            </div>
          )}

          {/* STEP 3 */}
          {step === 3 && (
            <div className="bg-white border border-pborder rounded-2xl p-6">
              <h2 className="font-black text-lg text-ptext mb-5">Pagamento</h2>

              {/* Method selector */}
              <div className="grid grid-cols-3 gap-3 mb-5">
                {([['pix','⚡','PIX'],['card','💳','Cartão'],['boleto','📄','Boleto']] as const).map(([v, ic, lb]) => (
                  <button key={v} type="button" onClick={() => setPay(v)}
                    className={`flex flex-col items-center gap-1.5 p-3 rounded-xl border-2 transition-all ${
                      pay === v ? 'border-primary bg-plight text-primary' : 'border-pborder bg-white text-pmuted hover:border-primary/40'
                    }`}>
                    <span className="text-xl">{ic}</span>
                    <span className="text-xs font-bold">{lb}</span>
                  </button>
                ))}
              </div>

              {pay === 'pix' && (
                <div className="bg-green-50 border border-green-200 rounded-xl p-4 text-sm">
                  <p className="font-bold text-green-800 mb-1">✅ Aprovação instantânea</p>
                  <p className="text-xs text-green-700">QR Code gerado após confirmar. Válido por 30 min. Zero taxa.</p>
                </div>
              )}

              {pay === 'card' && (
                <div className="grid gap-3">
                  <div>
                    <Label>Número do cartão</Label>
                    <input className={inputCls + ' tracking-widest'} value={cNum}
                      onChange={e => setCNum(e.target.value)} placeholder="0000 0000 0000 0000" maxLength={19} />
                  </div>
                  <Field label="Nome no cartão" value={cNome} onChange={e => setCNome(e.target.value)} placeholder="MARIA DA SILVA" />
                  <div className="grid grid-cols-2 gap-3">
                    <Field label="Validade" value={cExp} onChange={e => setCExp(e.target.value)} placeholder="MM/AA" maxLength={5} />
                    <Field label="CVV" value={cCvv} onChange={e => setCCvv(e.target.value)} placeholder="123" maxLength={4} />
                  </div>
                  <div>
                    <Label>Parcelas</Label>
                    <select className={inputCls + ' cursor-pointer'}>
                      <option>1× de R$ {fmt(total)} sem juros</option>
                      <option>3× de R$ {fmt(total / 3)} sem juros</option>
                      <option>6× de R$ {fmt(total / 6)} sem juros</option>
                    </select>
                  </div>
                </div>
              )}

              {pay === 'boleto' && (
                <div className="bg-amber-50 border border-amber-200 rounded-xl p-4">
                  <p className="font-bold text-amber-800 mb-1">📄 Boleto Bancário</p>
                  <p className="text-xs text-amber-700">Vence em 3 dias úteis. Pedido confirmado após compensação.</p>
                </div>
              )}

              <div className="flex gap-3 mt-5">
                <Btn ghost onClick={() => setStep(2)}>← Voltar</Btn>
                <Btn full loading={loading} onClick={finalize}>
                  {pay === 'pix' ? '⚡ Gerar PIX' : pay === 'card' ? '💳 Pagar' : '📄 Gerar boleto'}
                  {' · R$ '}{fmt(total)}
                </Btn>
              </div>

              <p className="text-center text-xs text-pmuted mt-3 flex items-center justify-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-green-500" />
                Ambiente 100% seguro · SSL criptografado
              </p>
            </div>
          )}

          {/* STEP 4: Confirmation */}
          {step === 4 && (
            <div className="bg-white border border-pborder rounded-2xl p-8 text-center">
              <div className="w-16 h-16 bg-green-50 border-2 border-green-200 rounded-full flex items-center justify-center mx-auto mb-5">
                <CheckCircle2 className="w-8 h-8 text-green-500" />
              </div>
              <h2 className="text-2xl font-black text-ptext mb-2">
                {pay === 'pix' ? 'PIX gerado!' : pay === 'card' ? 'Pagamento aprovado!' : 'Boleto emitido!'}
              </h2>
              <div className="inline-flex items-center bg-pbg border border-pborder rounded-full px-4 py-1.5 text-sm font-bold text-ptext mb-4">
                Pedido #{orderId}
              </div>
              <p className="text-sm text-pmuted mb-6 max-w-sm mx-auto">
                {pay === 'pix' ? 'Copie o código e pague no app do banco. Aprovação em segundos.' :
                 pay === 'card' ? 'Pagamento confirmado! Confirmação enviada por e-mail.' :
                 'Boleto no seu e-mail. Vence em 3 dias úteis.'}
              </p>

              {pay === 'pix' && pixCode && (
                <div className="bg-pbg border border-pborder rounded-xl p-4 mb-5 text-left">
                  <p className="text-[10px] font-bold uppercase tracking-widest text-pmuted mb-2">PIX Copia e Cola</p>
                  <p className="text-[10px] text-ptext break-all select-all leading-relaxed mb-3">{pixCode}</p>
                  <button onClick={copyPix} className="flex items-center gap-2 bg-primary hover:bg-phover text-white rounded-lg px-3 py-2 text-xs font-bold transition-all">
                    {copied ? <CheckCircle2 className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                    {copied ? 'Copiado!' : 'Copiar código PIX'}
                  </button>
                </div>
              )}

              <Link href="/" className="inline-block bg-primary hover:bg-phover text-white font-bold px-8 py-3 rounded-xl transition-colors">
                Voltar à loja
              </Link>
            </div>
          )}
        </div>

        {/* ── RIGHT: order summary ── */}
        {step < 4 && (
          <div className="hidden lg:block sticky top-8">
            <div className="bg-white border border-pborder rounded-2xl p-5">
              <h3 className="font-bold text-sm text-ptext mb-4">Resumo do pedido</h3>
              {items.map(item => (
                <div key={item.product.id} className="flex items-center gap-3 mb-3 pb-3 border-b border-pborder last:border-0 last:mb-0 last:pb-0">
                  <div className="w-10 h-10 bg-plight rounded-xl border border-pborder flex items-center justify-center text-xl flex-shrink-0">
                    {item.product.emoji}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-bold text-ptext line-clamp-2">{item.product.name}</p>
                    <p className="text-[10px] text-pmuted">×{item.qty}</p>
                  </div>
                  <span className="text-sm font-bold text-primary flex-shrink-0">
                    R$ {fmt(item.product.price * item.qty)}
                  </span>
                </div>
              ))}
              <div className="pt-3 border-t border-pborder space-y-2 mt-1">
                <div className="flex justify-between text-sm">
                  <span className="text-pmuted">Subtotal</span>
                  <span className="font-semibold">R$ {fmt(subtotal)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-pmuted">Frete</span>
                  <span className={`font-semibold ${shipping === 0 ? 'text-green-600' : ''}`}>
                    {shipping === 0 ? 'Grátis' : `R$ ${fmt(shipping)}`}
                  </span>
                </div>
                <div className="flex justify-between items-center pt-2 border-t border-pborder">
                  <span className="font-black text-ptext">Total</span>
                  <span className="text-xl font-black text-primary">R$ {fmt(total)}</span>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
