import { site } from '../config/site'

const stats = [
  { value: '+87%', label: 'Avg. lead growth' },
  { value: '90', label: 'Days to results' },
  { value: '100+', label: 'Businesses coached' },
  { value: '1-on-1', label: 'Personalised sessions' },
]

export default function Hero() {
  return (
    <section
      className="relative min-h-[100dvh] overflow-hidden flex flex-col items-center justify-center pt-24 pb-20 sm:pt-28 bg-cover bg-center"
      style={{ backgroundImage: "url('/bg.png')" }}
    >
      <div className="absolute inset-0 bg-black/50" />
      {/* Background glows */}
      <div className="hero-glow pointer-events-none absolute -left-40 top-10 h-[500px] w-[500px] rounded-full bg-indigo-500/10 blur-[140px]" />
      <div className="hero-glow pointer-events-none absolute -right-40 bottom-10 h-[400px] w-[400px] rounded-full bg-violet-500/10 blur-[120px]" />
      <div className="hero-glow pointer-events-none absolute left-1/2 top-1/3 h-64 w-64 -translate-x-1/2 rounded-full bg-cyan-500/5 blur-[100px]" />

      {/* Grid overlay */}
      <div className="hero-grid pointer-events-none absolute inset-0 opacity-[0.04]" />

      <div className="relative mx-auto max-w-5xl px-4 sm:px-6 text-center">
        {/* Status badge */}
        <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-[#d8c72e]/30 bg-[#d8c72e]/10 px-4 py-1.5 text-xs font-medium text-[#d8c72e] sm:text-sm animate-fade-up">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#d8c72e] opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-[#d8c72e]" />
          </span>
          Now booking Q3 clients · Kerala &amp; Remote
        </div>

        {/* Main heading */}
        <h1 className="text-[clamp(2.25rem,6vw,4.25rem)] font-bold leading-[1.06] tracking-tight text-white animate-fade-up animation-delay-100">
          We help local businesses go{' '}
          <span className="bg-gradient-to-r from-[#fff27f] via-[#d8c72e] to-[#b6a613] bg-clip-text text-transparent">
            from offline to online
          </span>
          <br className="hidden sm:block" /> without the overwhelm.
        </h1>

        

        {/* CTA buttons */}
        <div className="mt-10 flex flex-col items-center gap-3 sm:flex-row sm:justify-center sm:gap-4 animate-fade-up animation-delay-300">
          <a
            href="#book"
            id="hero-cta-primary"
            className="group inline-flex items-center justify-center gap-2 rounded-full border border-[#d8c72e] bg-white/5 px-8 py-4 text-sm font-semibold text-white shadow-xl shadow-[#d8c72e]/25 transition hover:scale-[1.02] hover:shadow-[#d8c72e]/40 sm:text-base"
          >
            Book a Free Strategy Call
          </a>
          <a
            href="#mentor"
            id="hero-cta-primary"
            className="group inline-flex items-center justify-center gap-2 rounded-full border border-[#d8c72e] bg-white/5 px-8 py-4 text-sm font-semibold text-white shadow-xl shadow-[#d8c72e]/25 transition hover:scale-[1.02] hover:shadow-[#d8c72e]/40 sm:text-base"
          >
            Meet the Coach
          </a>
        </div>

        {/* Highlight pills */}
        {/* <ul className="mt-8 flex flex-wrap justify-center gap-x-5 gap-y-2 animate-fade-up animation-delay-400">
          {site.highlights.map((item) => (
            <li key={item} className="flex items-center gap-2 text-sm text-slate-400">
              <svg className="h-4 w-4 shrink-0 text-emerald-400" fill="currentColor" viewBox="0 0 20 20">
                <path
                  fillRule="evenodd"
                  d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                  clipRule="evenodd"
                />
              </svg>
              {item}
            </li>
          ))}
        </ul> */}

        {/* Divider */}
        <div className="mt-16 border-t border-white/8" />

        {/* Stats bar */}
        <div className="mt-12 grid grid-cols-2 gap-6 sm:grid-cols-4 animate-fade-up animation-delay-400">
          {stats.map((s, i) => (
            <div key={i} className="flex flex-col items-center gap-1">
              <span className="text-3xl font-bold text-white sm:text-4xl">{s.value}</span>
              <span className="text-xs font-medium uppercase tracking-widest text-slate-500">{s.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
