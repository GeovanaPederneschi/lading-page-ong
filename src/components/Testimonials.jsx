const testimonials = [
  {
    name: 'Lucas Ferreira',
    age: 11,
    city: 'Fortaleza, CE',
    avatar: '👦',
    avatarBg: 'bg-blue-100',
    quote:
      'Antes eu não gostava de estudar porque não tinha livros nem lápis. O Raízes me deu tudo isso e hoje eu quero ser médico. Minha mãe chora de alegria quando vê minhas notas.',
    year: 'Atendido desde 2022',
  },
  {
    name: 'Ana Clara Souza',
    age: 9,
    city: 'Recife, PE',
    avatar: '👧',
    avatarBg: 'bg-pink-100',
    quote:
      'A professora do Raízes acredita em mim. Ela fala que eu sou boa em matemática e isso me faz estudar mais. Já ganhei um concurso de redação na escola!',
    year: 'Atendida desde 2021',
  },
  {
    name: 'Matheus Oliveira',
    age: 13,
    city: 'Salvador, BA',
    avatar: '🧑',
    avatarBg: 'bg-green-100',
    quote:
      'Eu ia desistir da escola para trabalhar. O Instituto me deu bolsa de reforço e hoje estou no melhor da turma. Quero ser engenheiro e um dia ajudar outras crianças como eu.',
    year: 'Atendido desde 2020',
  },
  {
    name: 'Isabela Costa',
    age: 10,
    city: 'Belém, PA',
    avatar: '👧',
    avatarBg: 'bg-yellow-100',
    quote:
      'O que mais gosto é da biblioteca do projeto. Nunca tinha visto tantos livros na minha vida. Já li mais de 30 livros esse ano!',
    year: 'Atendida desde 2023',
  },
]

function StarRating() {
  return (
    <div className="flex gap-0.5">
      {[1, 2, 3, 4, 5].map(i => (
        <svg key={i} className="w-4 h-4 text-[#E8690A]" fill="currentColor" viewBox="0 0 20 20">
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  )
}

export default function Testimonials() {
  return (
    <section id="historias" className="py-24 bg-[#F7F7F7]">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="inline-block text-[#E8690A] font-bold text-sm uppercase tracking-widest mb-3">
            Histórias reais
          </span>
          <h2 className="text-3xl md:text-4xl font-black text-gray-800 mb-4">
            Elas são o motivo de tudo
          </h2>
          <p className="text-gray-500 text-lg max-w-xl mx-auto">
            Cada depoimento é um lembrete do porquê continuamos. Conheça quem você está ajudando.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {testimonials.map((t, i) => (
            <div
              key={i}
              className="bg-white rounded-2xl p-7 shadow-sm border border-gray-100 hover:shadow-lg transition-shadow flex flex-col gap-4"
            >
              <StarRating />
              <p className="text-gray-700 leading-relaxed italic text-base">
                "{t.quote}"
              </p>
              <div className="flex items-center gap-3 pt-2 border-t border-gray-100">
                <div className={`w-12 h-12 rounded-full ${t.avatarBg} flex items-center justify-center text-2xl shrink-0`}>
                  {t.avatar}
                </div>
                <div>
                  <p className="font-extrabold text-gray-800">{t.name}, {t.age} anos</p>
                  <p className="text-xs text-gray-400 font-semibold">{t.city} • {t.year}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA inside */}
        <div className="mt-12 text-center">
          <p className="text-gray-500 mb-4 font-semibold">
            Ajude a escrever mais histórias como essas
          </p>
          <a
            href="#doacao"
            className="inline-flex items-center gap-2 bg-[#E8690A] hover:bg-[#C4570A] text-white font-extrabold px-8 py-4 rounded-full transition-all hover:scale-105 shadow-lg"
          >
            ❤️ Fazer minha doação
          </a>
        </div>
      </div>
    </section>
  )
}
