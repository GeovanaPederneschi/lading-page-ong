const partners = [
  { name: 'Fundação Educar Brasil', icon: '🏛️', type: 'Parceiro institucional' },
  { name: 'Instituto BankBrasil', icon: '🏦', type: 'Parceiro financeiro' },
  { name: 'Prefeitura de Fortaleza', icon: '🏙️', type: 'Parceiro governamental' },
  { name: 'Grupo Editorial Saber+', icon: '📚', type: 'Parceiro de conteúdo' },
  { name: 'Tech4Good Brasil', icon: '💻', type: 'Parceiro tecnológico' },
  { name: 'Clínica Saúde & Vida', icon: '🏥', type: 'Parceiro de saúde' },
]

const seals = [
  {
    icon: '🏅',
    name: 'OSCIP Certificada',
    desc: 'Organização reconhecida pelo Ministério da Justiça como Organização da Sociedade Civil de Interesse Público',
    color: 'border-blue-200 bg-blue-50',
    textColor: 'text-blue-700',
  },
  {
    icon: '✅',
    name: 'Transparency International',
    desc: 'Índice A+ em transparência financeira — prestação de contas auditada anualmente por empresa independente',
    color: 'border-green-200 bg-green-50',
    textColor: 'text-green-700',
  },
  {
    icon: '🌟',
    name: 'Prêmio Impacto Social 2024',
    desc: 'Reconhecida entre as 10 melhores ONGs de educação do Brasil pelo Fórum Nacional do Terceiro Setor',
    color: 'border-yellow-200 bg-yellow-50',
    textColor: 'text-yellow-700',
  },
  {
    icon: '🔐',
    name: 'LGPD Compliance',
    desc: 'Certificação de conformidade com a Lei Geral de Proteção de Dados — seus dados estão protegidos',
    color: 'border-purple-200 bg-purple-50',
    textColor: 'text-purple-700',
  },
]

export default function Partners() {
  return (
    <section id="parceiros" className="py-24 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        {/* Seals */}
        <div className="text-center mb-14">
          <span className="inline-block text-[#E8690A] font-bold text-sm uppercase tracking-widest mb-3">
            Credibilidade
          </span>
          <h2 className="text-3xl md:text-4xl font-black text-gray-800 mb-4">
            Certificações e selos de transparência
          </h2>
          <p className="text-gray-500 text-lg max-w-xl mx-auto">
            Somos auditados e reconhecidos para que você doa com total confiança.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-20">
          {seals.map(s => (
            <div key={s.name} className={`rounded-2xl border-2 ${s.color} p-5 flex flex-col gap-3`}>
              <span className="text-4xl">{s.icon}</span>
              <p className={`font-extrabold ${s.textColor} text-sm`}>{s.name}</p>
              <p className="text-gray-500 text-xs leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>

        {/* Partners */}
        <div className="text-center mb-10">
          <h3 className="text-2xl font-black text-gray-800 mb-2">Nossos parceiros</h3>
          <p className="text-gray-500">Organizações que acreditam no poder da educação.</p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {partners.map(p => (
            <div
              key={p.name}
              className="flex items-center gap-4 bg-[#F7F7F7] rounded-xl p-4 border border-gray-100 hover:border-orange-200 hover:bg-orange-50 transition-colors"
            >
              <span className="text-3xl shrink-0">{p.icon}</span>
              <div>
                <p className="font-extrabold text-gray-800 text-sm">{p.name}</p>
                <p className="text-xs text-gray-400 font-semibold">{p.type}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Impact report CTA */}
        <div className="mt-16 bg-gradient-to-r from-[#E8690A] to-orange-400 rounded-3xl p-8 md:p-12 text-white text-center">
          <span className="text-5xl block mb-4">📊</span>
          <h3 className="text-2xl md:text-3xl font-black mb-3">Relatório de Impacto 2024</h3>
          <p className="text-white/80 mb-6 max-w-lg mx-auto leading-relaxed">
            Baixe gratuitamente o relatório completo com dados financeiros, programas realizados
            e histórias de impacto do último ano.
          </p>
          <a
            href="#"
            className="inline-flex items-center gap-2 bg-white text-[#E8690A] font-extrabold px-8 py-4 rounded-full hover:bg-orange-50 transition-colors shadow-lg"
          >
            📥 Baixar relatório 2024 (PDF)
          </a>
        </div>
      </div>
    </section>
  )
}
