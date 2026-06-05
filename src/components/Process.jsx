import { steps } from '../config/site'
import { useInView } from '../hooks/useInView'

export default function Process() {
  const [ref, visible] = useInView()

  return (
    <section id="process" className="relative py-20 sm:py-28">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-indigo-950/15 to-transparent" />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        <div
          ref={ref}
          className={`mx-auto max-w-2xl text-center transition-all duration-700 ${
            visible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
          }`}
        >
          <p className="text-sm font-semibold uppercase tracking-widest text-[#f0dd31]">
            My approach
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            A simple 4-step path to a thriving online business
          </h2>
        </div>

        <div className="relative mt-14">
          <div className="absolute left-6 top-0 hidden h-full w-px bg-gradient-to-b from-[#f0dd31]/50 via-[#f0dd31]/20 to-transparent sm:left-1/2 sm:block sm:-translate-x-px" />

          <div className="space-y-8 sm:space-y-12">
            {steps.map((step, i) => (
              <div
                key={step.num}
                className={`relative grid items-center gap-6 sm:grid-cols-2 sm:gap-12 ${
                  visible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
                }`}
                style={{ transition: 'all 0.6s ease', transitionDelay: visible ? `${i * 120}ms` : '0ms' }}
              >
                <div className={`${i % 2 === 1 ? 'sm:order-2 sm:text-left' : 'sm:text-right'}`}>
                  <span className="inline-block text-5xl font-bold text-[#f0dd31]/20 sm:text-6xl">
                    {step.num}
                  </span>
                  <h3 className="mt-1 text-xl font-semibold text-white sm:text-2xl">{step.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-400 sm:text-base">
                    {step.description}
                  </p>
                </div>

                <div className={`hidden sm:block ${i % 2 === 1 ? 'sm:order-1' : ''}`}>
                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border-2 border-[#f0dd31] bg-[#0d1117] text-sm font-bold text-[#f0dd31] shadow-lg shadow-[#f0dd31]/20">
                    {step.num}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
