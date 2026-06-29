export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="bg-gray-900 text-gray-300">
      {/* Main footer */}
      <div className="max-w-6xl mx-auto px-6 py-16 grid md:grid-cols-4 gap-10">
        {/* Brand */}
        <div className="md:col-span-1">
          <div className="flex items-center gap-2 mb-4">
            <span className="text-3xl">🌱</span>
            <div>
              <p className="text-white font-extrabold text-lg leading-tight">Instituto Raízes</p>
              <p className="text-[#E8690A] text-xs font-semibold">Educação que Transforma</p>
            </div>
          </div>
          <p className="text-sm leading-relaxed text-gray-400 mb-6">
            Desde 2016 transformando vidas por meio da educação.
            Cada criança merece uma chance real.
          </p>
          <div className="flex gap-3">
            {[
              { icon: '📘', label: 'Facebook' },
              { icon: '📷', label: 'Instagram' },
              { icon: '🐦', label: 'Twitter/X' },
              { icon: '▶️', label: 'YouTube' },
            ].map(s => (
              <a
                key={s.label}
                href="#"
                aria-label={s.label}
                className="w-9 h-9 bg-gray-700 rounded-full flex items-center justify-center text-sm hover:bg-[#E8690A] transition-colors"
              >
                {s.icon}
              </a>
            ))}
          </div>
        </div>

        {/* Links */}
        <div>
          <p className="text-white font-extrabold mb-4 text-sm uppercase tracking-wider">Navegação</p>
          <ul className="space-y-2">
            {['Quem somos', 'Nossos programas', 'Como funciona', 'Histórias', 'Blog', 'Imprensa'].map(l => (
              <li key={l}>
                <a href="#" className="text-sm text-gray-400 hover:text-[#E8690A] transition-colors font-semibold">
                  {l}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Programs */}
        <div>
          <p className="text-white font-extrabold mb-4 text-sm uppercase tracking-wider">Programas</p>
          <ul className="space-y-2">
            {['Reforço Escolar', 'Bolsa Raízes', 'Kit Escolar', 'Alimentação', 'Formação Docente', 'Arte & Cultura'].map(p => (
              <li key={p}>
                <a href="#" className="text-sm text-gray-400 hover:text-[#E8690A] transition-colors font-semibold">
                  {p}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <p className="text-white font-extrabold mb-4 text-sm uppercase tracking-wider">Contato</p>
          <ul className="space-y-3 text-sm text-gray-400">
            <li className="flex gap-2">
              <span>📍</span>
              <span>Rua das Flores, 245 — Sala 12<br />Fortaleza, CE — CEP 60110-040</span>
            </li>
            <li className="flex gap-2">
              <span>📞</span>
              <a href="#" className="hover:text-[#E8690A] transition-colors font-semibold">(85) 3210-4567</a>
            </li>
            <li className="flex gap-2">
              <span>✉️</span>
              <a href="#" className="hover:text-[#E8690A] transition-colors font-semibold">contato@institutoraizes.org.br</a>
            </li>
            <li className="flex gap-2">
              <span>🕐</span>
              <span>Seg–Sex, 8h às 18h</span>
            </li>
          </ul>

          <div className="mt-6 p-4 bg-gray-800 rounded-xl border border-gray-700">
            <p className="text-xs text-gray-500 font-semibold mb-1">Dados institucionais</p>
            <p className="text-xs text-gray-400 font-semibold">CNPJ: 28.471.392/0001-55</p>
            <p className="text-xs text-gray-400">Fundação: 14 de março de 2016</p>
            <p className="text-xs text-gray-400">OSCIP nº 5.821/2017</p>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-gray-800">
        <div className="max-w-6xl mx-auto px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-gray-500">
          <p>
            © {year} Instituto Raízes — Educação que Transforma. Todos os direitos reservados.
          </p>
          <div className="flex gap-4">
            <a href="#" className="hover:text-gray-300 transition-colors font-semibold">Política de Privacidade</a>
            <a href="#" className="hover:text-gray-300 transition-colors font-semibold">Termos de Uso</a>
            <a href="#" className="hover:text-gray-300 transition-colors font-semibold">Relatório de Impacto</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
