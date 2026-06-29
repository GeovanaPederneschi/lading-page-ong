const steps = [
  {
    icon: '💳',
    number: '01',
    title: 'Você escolhe o valor',
    desc: 'Selecione o valor da sua doação — a partir de R$30. Qualquer quantia já muda uma história.',
    color: 'bg-orange-50 border-orange-200',
    iconBg: 'bg-[#E8690A]',
  },
  {
    icon: '📦',
    number: '02',
    title: 'Alocamos os recursos',
    desc: 'Sua doação vai direto para kits escolares, alimentação e professores capacitados nas comunidades parceiras.',
    color: 'bg-amber-50 border-amber-200',
    iconBg: 'bg-amber-500',
  },
  {
    icon: '🌟',
    number: '03',
    title: 'A criança é impactada',
    desc: 'Em até 30 dias, sua doação já está ativa na vida de uma criança. Você recebe um relatório de impacto por e-mail.',
    color: 'bg-green-50 border-green-200',
    iconBg: 'bg-green-500',
  },
]

export default function HowItWorks() {
  return (
    <section id="como-funciona" className="py-24 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="inline-block text-[#E8690A] font-bold text-sm uppercase tracking-widest mb-3">
            Transparência total
          </span>
          <h2 className="text-3xl md:text-4xl font-black text-gray-800 mb-4">
            Como sua doação chega até elas
          </h2>
          <p className="text-gray-500 text-lg max-w-xl mx-auto">
            Cada centavo é rastreado e reportado. Você sabe exatamente onde seu dinheiro vai.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 relative">
          {/* Connector line (desktop) */}
          <div className="hidden md:block absolute top-16 left-[calc(16.67%+2rem)] right-[calc(16.67%+2rem)] h-0.5 bg-orange-200 z-0" />

          {steps.map((step, i) => (
            <div key={i} className="relative z-10 flex flex-col items-center text-center">
              <div className={`w-28 h-28 rounded-full ${step.iconBg} flex items-center justify-center text-5xl mb-6 shadow-lg`}>
                {step.icon}
              </div>
              <div className={`w-full rounded-2xl border ${step.color} p-6`}>
                <span className="text-xs font-black text-gray-400 tracking-widest uppercase">
                  Passo {step.number}
                </span>
                <h3 className="text-xl font-black text-gray-800 mt-2 mb-3">{step.title}</h3>
                <p className="text-gray-500 leading-relaxed text-sm">{step.desc}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Trust bar */}
        <div className="mt-16 bg-[#F7F7F7] rounded-2xl p-6 flex flex-wrap justify-center gap-8 items-center text-center">
          {[
            { icon: '🔒', label: 'Doação 100% segura' },
            { icon: '📊', label: 'Relatórios mensais' },
            { icon: '✅', label: 'Auditoria independente' },
            { icon: '🧾', label: 'Recibo fiscal (Lei Rouanet)' },
          ].map(item => (
            <div key={item.label} className="flex items-center gap-2 text-gray-600 font-semibold text-sm">
              <span className="text-xl">{item.icon}</span>
              {item.label}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
