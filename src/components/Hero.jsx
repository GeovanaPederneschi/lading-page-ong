export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1509062522246-3755977927d7?w=1600&q=80&fit=crop')",
        }}
      />

      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/55 to-black/30" />

      {/* Content */}
      <div className="relative z-10 max-w-6xl mx-auto px-6 py-32 flex flex-col md:flex-row items-center gap-12">
        <div className="flex-1 text-white text-center md:text-left">
          <span className="inline-block bg-[#E8690A] text-white text-xs font-bold uppercase tracking-widest px-4 py-1.5 rounded-full mb-6">
            🌱 Educação que Transforma
          </span>

          <h1 className="text-4xl md:text-6xl font-black leading-tight mb-6 drop-shadow-lg">
            Cada criança merece<br />
            <span className="text-[#E8690A]">uma chance real.</span>
          </h1>

          <p className="text-lg md:text-xl text-white/85 max-w-lg mb-8 leading-relaxed">
            Desde 2016, o Instituto Raízes leva educação de qualidade para crianças
            em situação de vulnerabilidade. Sua doação transforma histórias.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
            <a
              href="#doacao"
              className="inline-flex items-center justify-center gap-2 bg-[#E8690A] hover:bg-[#C4570A] text-white font-extrabold text-lg px-8 py-4 rounded-full transition-all hover:scale-105 shadow-xl pulse-orange"
            >
              ❤️ Quero doar agora
            </a>
            <a
              href="#como-funciona"
              className="inline-flex items-center justify-center gap-2 border-2 border-white/60 text-white hover:bg-white/10 font-bold text-lg px-8 py-4 rounded-full transition-all"
            >
              Como funciona →
            </a>
          </div>

          <div className="mt-8 flex items-center gap-3 justify-center md:justify-start">
            <div className="flex -space-x-2">
              {['😊','🙂','😄','😃'].map((e, i) => (
                <span
                  key={i}
                  className="w-9 h-9 rounded-full bg-orange-200 border-2 border-white flex items-center justify-center text-sm"
                >
                  {e}
                </span>
              ))}
            </div>
            <p className="text-sm text-white/80">
              <strong className="text-white">+420 doadores</strong> ativos neste mês
            </p>
          </div>
        </div>

        {/* Floating card */}
        <div className="hidden lg:block bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-6 text-white w-72 shrink-0">
          <p className="text-sm font-semibold text-orange-300 mb-1">Impacto em tempo real</p>
          <p className="text-3xl font-black mb-1">1.200</p>
          <p className="text-white/70 text-sm mb-4">crianças atendidas em 2025</p>
          <div className="w-full bg-white/20 rounded-full h-2 mb-2">
            <div className="bg-[#E8690A] h-2 rounded-full" style={{ width: '72%' }} />
          </div>
          <p className="text-xs text-white/60">72% da meta anual atingida</p>
          <hr className="border-white/20 my-4" />
          <p className="text-xs text-white/80 italic">
            "Hoje estudo com orgulho por causa do Raízes."
            <br /><strong className="not-italic">— Lucas, 11 anos, Fortaleza</strong>
          </p>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 text-white/50 animate-bounce">
        <span className="text-xs">role para baixo</span>
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </div>
    </section>
  )
}
