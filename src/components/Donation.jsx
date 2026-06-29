import { useState } from 'react'

const presets = [
  { value: 30, label: 'R$ 30', impact: 'Compra 2 kits escolares completos' },
  { value: 50, label: 'R$ 50', impact: 'Financia 1 mês de reforço escolar' },
  { value: 100, label: 'R$ 100', impact: 'Alimentação por 1 mês para 1 criança' },
  { value: 200, label: 'R$ 200', impact: 'Bolsa completa por 2 meses' },
]

const frequencies = [
  { id: 'mensal', label: '💙 Mensal', desc: 'Impacto contínuo' },
  { id: 'unico', label: '🎁 Único', desc: 'Uma vez' },
]

export default function Donation() {
  const [selected, setSelected] = useState(50)
  const [custom, setCustom] = useState('')
  const [frequency, setFrequency] = useState('mensal')
  const [isCustom, setIsCustom] = useState(false)

  const effectiveValue = isCustom ? Number(custom) || 0 : selected
  const impact = presets.find(p => p.value === selected)?.impact

  const handlePreset = (val) => {
    setSelected(val)
    setIsCustom(false)
    setCustom('')
  }

  const handleCustom = (e) => {
    setCustom(e.target.value)
    setIsCustom(true)
  }

  return (
    <section id="doacao" className="py-24 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left — info */}
          <div>
            <span className="inline-block text-[#E8690A] font-bold text-sm uppercase tracking-widest mb-3">
              Faça a diferença
            </span>
            <h2 className="text-3xl md:text-4xl font-black text-gray-800 mb-4">
              Escolha o valor da sua doação
            </h2>
            <p className="text-gray-500 text-lg mb-8 leading-relaxed">
              Qualquer valor já começa a transformar a vida de uma criança.
              Doações mensais garantem continuidade no projeto educacional.
            </p>

            <ul className="space-y-3 mb-8">
              {[
                '100% das doações vão para as crianças',
                'Recibo por e-mail em até 24h',
                'Relatório de impacto mensal',
                'Cancele quando quiser (doação mensal)',
              ].map(item => (
                <li key={item} className="flex items-center gap-3 text-gray-600 font-semibold">
                  <span className="w-5 h-5 rounded-full bg-green-100 text-green-600 flex items-center justify-center text-xs font-black shrink-0">✓</span>
                  {item}
                </li>
              ))}
            </ul>

            <div className="bg-orange-50 border border-orange-200 rounded-2xl p-5 flex gap-4 items-start">
              <span className="text-3xl">🌱</span>
              <div>
                <p className="font-black text-gray-800 mb-1">Seja um Padrinho Raízes</p>
                <p className="text-sm text-gray-500 leading-relaxed">
                  Com R$100/mês você adota uma criança no projeto e recebe
                  atualizações exclusivas sobre o progresso dela. Vagas limitadas.
                </p>
              </div>
            </div>
          </div>

          {/* Right — widget */}
          <div className="bg-[#F7F7F7] rounded-3xl p-8 shadow-xl border border-gray-100">
            {/* Frequency toggle */}
            <div className="flex gap-3 mb-6">
              {frequencies.map(f => (
                <button
                  key={f.id}
                  onClick={() => setFrequency(f.id)}
                  className={`flex-1 py-3 rounded-xl font-bold text-sm transition-all ${
                    frequency === f.id
                      ? 'bg-[#E8690A] text-white shadow-md'
                      : 'bg-white text-gray-500 border border-gray-200 hover:border-orange-300'
                  }`}
                >
                  {f.label}
                  <span className="block text-xs font-normal opacity-70">{f.desc}</span>
                </button>
              ))}
            </div>

            {/* Preset values */}
            <div className="grid grid-cols-2 gap-3 mb-4">
              {presets.map(p => (
                <button
                  key={p.value}
                  onClick={() => handlePreset(p.value)}
                  className={`py-4 rounded-xl font-extrabold text-lg transition-all border-2 ${
                    selected === p.value && !isCustom
                      ? 'bg-[#E8690A] border-[#E8690A] text-white shadow-lg scale-105'
                      : 'bg-white border-gray-200 text-gray-700 hover:border-[#E8690A] hover:text-[#E8690A]'
                  }`}
                >
                  {p.label}
                </button>
              ))}
            </div>

            {/* Custom value */}
            <div className="relative mb-6">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 font-bold text-lg">R$</span>
              <input
                type="number"
                min="1"
                placeholder="Outro valor"
                value={custom}
                onFocus={() => setIsCustom(true)}
                onChange={handleCustom}
                className={`w-full pl-10 pr-4 py-4 rounded-xl border-2 font-bold text-lg transition-all outline-none ${
                  isCustom
                    ? 'border-[#E8690A] bg-orange-50'
                    : 'border-gray-200 bg-white'
                }`}
              />
            </div>

            {/* Impact message */}
            {!isCustom && impact && (
              <div className="bg-green-50 border border-green-200 rounded-xl p-3 mb-6 text-center">
                <p className="text-green-700 font-bold text-sm">
                  🌟 {impact}
                </p>
              </div>
            )}

            {/* Total */}
            <div className="flex justify-between items-center mb-4 bg-white rounded-xl p-4 border border-gray-100">
              <span className="text-gray-500 font-semibold">Sua doação</span>
              <span className="text-2xl font-black text-[#E8690A]">
                R$ {effectiveValue > 0 ? effectiveValue.toFixed(2).replace('.', ',') : '0,00'}
                {frequency === 'mensal' && <span className="text-sm text-gray-400">/mês</span>}
              </span>
            </div>

            <button className="w-full bg-[#E8690A] hover:bg-[#C4570A] text-white font-extrabold text-lg py-4 rounded-xl transition-all hover:scale-[1.02] shadow-lg">
              ❤️ Doar agora com segurança
            </button>
            <p className="text-center text-xs text-gray-400 mt-3 font-semibold">
              🔒 Pagamento 100% seguro via SSL · Cartão, Pix ou boleto
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
