import { useState } from 'react'

const areas = [
  'Educação / Tutoria',
  'Design e Comunicação',
  'Tecnologia',
  'Captação de Recursos',
  'Logística e Eventos',
  'Saúde e Bem-estar',
]

export default function Volunteer() {
  const [form, setForm] = useState({ nome: '', email: '', cidade: '', area: '', mensagem: '' })
  const [sent, setSent] = useState(false)

  const handleChange = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }))

  const handleSubmit = e => {
    e.preventDefault()
    setSent(true)
  }

  return (
    <section id="voluntario" className="py-24 bg-[#F7F7F7]">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Left */}
          <div>
            <span className="inline-block text-[#E8690A] font-bold text-sm uppercase tracking-widest mb-3">
              Voluntariado
            </span>
            <h2 className="text-3xl md:text-4xl font-black text-gray-800 mb-4">
              Seja voluntário e transforme vidas junto com a gente
            </h2>
            <p className="text-gray-500 text-lg mb-8 leading-relaxed">
              Não precisa de dinheiro para ajudar — você pode contribuir com
              seu tempo, talento e energia. Temos espaço para todos os perfis.
            </p>

            <div className="space-y-4 mb-8">
              {[
                { icon: '🕐', title: 'Flexibilidade total', desc: 'Atuação presencial ou remota, com carga horária combinada com você.' },
                { icon: '🎓', title: 'Capacitação gratuita', desc: 'Oferecemos treinamento completo antes do início das atividades.' },
                { icon: '📜', title: 'Certificado reconhecido', desc: 'Declaração de voluntariado válida para currículo e horas complementares.' },
              ].map(item => (
                <div key={item.title} className="flex gap-4 bg-white rounded-xl p-4 border border-gray-100 shadow-sm">
                  <span className="text-3xl shrink-0">{item.icon}</span>
                  <div>
                    <p className="font-extrabold text-gray-800 mb-1">{item.title}</p>
                    <p className="text-sm text-gray-500">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right — form */}
          <div className="bg-white rounded-3xl p-8 shadow-xl border border-gray-100">
            {sent ? (
              <div className="text-center py-12">
                <span className="text-7xl block mb-4">🎉</span>
                <h3 className="text-2xl font-black text-gray-800 mb-3">Incrível, {form.nome.split(' ')[0]}!</h3>
                <p className="text-gray-500 leading-relaxed">
                  Recebemos seu cadastro e entraremos em contato pelo e-mail
                  <strong className="text-gray-700"> {form.email}</strong> em até 48h.
                  Bem-vindo(a) à família Raízes! 🌱
                </p>
                <button
                  onClick={() => { setSent(false); setForm({ nome: '', email: '', cidade: '', area: '', mensagem: '' }) }}
                  className="mt-6 text-[#E8690A] font-bold text-sm hover:underline"
                >
                  Cadastrar outra pessoa
                </button>
              </div>
            ) : (
              <>
                <h3 className="text-xl font-black text-gray-800 mb-6">Preencha para se cadastrar</h3>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label className="block text-sm font-bold text-gray-600 mb-1">Nome completo *</label>
                    <input
                      type="text"
                      name="nome"
                      required
                      value={form.nome}
                      onChange={handleChange}
                      placeholder="Seu nome"
                      className="w-full border border-gray-200 rounded-xl px-4 py-3 font-semibold text-gray-800 focus:outline-none focus:border-[#E8690A] transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-bold text-gray-600 mb-1">E-mail *</label>
                    <input
                      type="email"
                      name="email"
                      required
                      value={form.email}
                      onChange={handleChange}
                      placeholder="seu@email.com"
                      className="w-full border border-gray-200 rounded-xl px-4 py-3 font-semibold text-gray-800 focus:outline-none focus:border-[#E8690A] transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-bold text-gray-600 mb-1">Cidade *</label>
                    <input
                      type="text"
                      name="cidade"
                      required
                      value={form.cidade}
                      onChange={handleChange}
                      placeholder="Sua cidade"
                      className="w-full border border-gray-200 rounded-xl px-4 py-3 font-semibold text-gray-800 focus:outline-none focus:border-[#E8690A] transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-bold text-gray-600 mb-1">Área de interesse *</label>
                    <select
                      name="area"
                      required
                      value={form.area}
                      onChange={handleChange}
                      className="w-full border border-gray-200 rounded-xl px-4 py-3 font-semibold text-gray-800 focus:outline-none focus:border-[#E8690A] transition-colors bg-white"
                    >
                      <option value="">Selecione uma área</option>
                      {areas.map(a => <option key={a} value={a}>{a}</option>)}
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-bold text-gray-600 mb-1">Mensagem (opcional)</label>
                    <textarea
                      name="mensagem"
                      value={form.mensagem}
                      onChange={handleChange}
                      rows={3}
                      placeholder="Conte um pouco sobre você e como quer ajudar..."
                      className="w-full border border-gray-200 rounded-xl px-4 py-3 font-semibold text-gray-800 focus:outline-none focus:border-[#E8690A] transition-colors resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-[#E8690A] hover:bg-[#C4570A] text-white font-extrabold py-4 rounded-xl transition-all hover:scale-[1.02] shadow-lg text-lg"
                  >
                    🤝 Quero ser voluntário(a)
                  </button>
                </form>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
