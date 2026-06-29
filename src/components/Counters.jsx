import { useEffect, useRef, useState } from 'react'

function useCountUp(target, duration = 2000, started) {
  const [count, setCount] = useState(0)

  useEffect(() => {
    if (!started) return
    let startTime = null
    const step = (timestamp) => {
      if (!startTime) startTime = timestamp
      const progress = Math.min((timestamp - startTime) / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      setCount(Math.floor(eased * target))
      if (progress < 1) requestAnimationFrame(step)
    }
    requestAnimationFrame(step)
  }, [started, target, duration])

  return count
}

function StatCard({ icon, value, suffix, label, delay, started }) {
  const count = useCountUp(value, 2200, started)

  return (
    <div
      className="flex flex-col items-center gap-3 p-8 bg-white rounded-2xl shadow-lg border border-orange-50 hover:shadow-xl transition-shadow"
      style={{ animationDelay: `${delay}ms` }}
    >
      <span className="text-5xl">{icon}</span>
      <p className="text-5xl font-black text-[#E8690A]">
        {count.toLocaleString('pt-BR')}{suffix}
      </p>
      <p className="text-gray-500 font-semibold text-center leading-snug">{label}</p>
    </div>
  )
}

export default function Counters() {
  const ref = useRef(null)
  const [started, setStarted] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setStarted(true) },
      { threshold: 0.3 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  const stats = [
    { icon: '👧', value: 1200, suffix: '+', label: 'crianças atendidas', delay: 0 },
    { icon: '📅', value: 8, suffix: '', label: 'anos de história', delay: 150 },
    { icon: '🏙️', value: 15, suffix: '', label: 'cidades alcançadas', delay: 300 },
    { icon: '🤝', value: 340, suffix: '+', label: 'voluntários ativos', delay: 450 },
  ]

  return (
    <section ref={ref} className="py-20 bg-[#F7F7F7]">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-12">
          <span className="inline-block text-[#E8690A] font-bold text-sm uppercase tracking-widest mb-3">
            Nosso impacto
          </span>
          <h2 className="text-3xl md:text-4xl font-black text-gray-800">
            Números que representam vidas
          </h2>
          <p className="text-gray-500 mt-3 text-lg">
            Cada número aqui é uma história real de transformação.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {stats.map(s => (
            <StatCard key={s.label} {...s} started={started} />
          ))}
        </div>
      </div>
    </section>
  )
}
