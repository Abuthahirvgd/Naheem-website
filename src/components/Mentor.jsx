import { site, whatsappUrl } from '../config/site'
import { useInView } from '../hooks/useInView'

const credentials = [
  { icon: '🎓', label: '5+ years in digital business coaching' },
  { icon: '📍', label: 'Based in Kerala · serving clients across India' },
  { icon: '🤝', label: '100+ local businesses transformed' },
  { icon: '📱', label: 'Expert in SEO, e-commerce & automation' },
]

export default function Mentor() {
  const [ref, visible] = useInView()

  return (
    <section id="mentor" className="relative py-20 sm:py-28">
      {/* Subtle background accent */}
      <div className="absolute inset-0 bg-gradient-to-b from-indigo-950/10 via-transparent to-transparent" />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        {/* Section label */}
        <div
          ref={ref}
          className={`mx-auto max-w-2xl text-center transition-all duration-700 ${
            visible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
          }`}
        >
          <p className="text-sm font-semibold uppercase tracking-widest text-[#f0dd31]">
            Meet your coach
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            The person behind Freedom Biz Club
          </h2>
        </div>

        {/* Main content */}
        <div className="mt-16 grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          {/* Photo column */}
          <div
            className={`relative mx-auto w-full max-w-sm transition-all duration-700 ${
              visible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
            }`}
            style={{ transitionDelay: visible ? '100ms' : '0ms' }}
          >
            <div className="relative">
              {/* Glow ring behind image */}
              <div className="absolute -inset-4 rounded-[2rem] bg-gradient-to-br from-[#d8c72e]/25 via-[#d8c72e]/20 to-[#d8c72e]/15 blur-md" />

              {/* Photo frame */}
              <div className="relative overflow-hidden rounded-[1.75rem] border border-white/10 bg-[#161b27] shadow-2xl shadow-black/50">
                <img
                  src={site.heroImage}
                  alt="Naheem — Digital Business Coach at Freedom Biz Club"
                  width={600}
                  height={700}
                  className="aspect-[4/5] w-full object-cover object-top"
                />
                {/* Gradient overlay at bottom */}
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0d1117] via-[#0d1117]/70 to-transparent p-6 pt-16">
                  <p className="text-lg font-semibold text-white">Mohammed Naheem</p>
                  <p className="text-sm text-[#d8c72e]">Founder · Freedom Biz Club</p>
                </div>
              </div>

              {/* Floating badge */}
              <div className="absolute -right-4 top-8 rounded-2xl border border-white/10 bg-[#161b27]/95 px-4 py-3 shadow-xl backdrop-blur-md sm:-right-6">
                <p className="text-2xl font-bold text-[#d8c72e]">100+</p>
                <p className="text-xs font-medium text-slate-300">Businesses coached</p>
              </div>
            </div>
          </div>

          {/* Bio column */}
          <div
            className={`transition-all duration-700 ${
              visible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
            }`}
            style={{ transitionDelay: visible ? '200ms' : '0ms' }}
          >
            <blockquote className="mb-8 rounded-2xl border border-indigo-500/15 bg-indigo-500/5 p-6 sm:p-7">
              <svg className="mb-3 h-7 w-7 text-[#d8c72e]/50" fill="currentColor" viewBox="0 0 24 24">
                <path d="M4.583 17.321C3.553 16.227 3 15 3 13.011c0-3.5 2.457-6.637 6.03-8.188l.893 1.378c-3.335 1.804-3.987 4.145-4.247 5.621.537-.278 1.24-.375 1.929-.311 1.804.167 3.226 1.648 3.226 3.489a3.5 3.5 0 01-3.5 3.5c-1.073 0-2.099-.49-2.748-1.179zm10 0C13.553 16.227 13 15 13 13.011c0-3.5 2.457-6.637 6.03-8.188l.893 1.378c-3.335 1.804-3.987 4.145-4.247 5.621.537-.278 1.24-.375 1.929-.311 1.804.167 3.226 1.648 3.226 3.489a3.5 3.5 0 01-3.5 3.5c-1.073 0-2.099-.49-2.748-1.179z" />
              </svg>
              <p className="text-base leading-relaxed text-slate-300 sm:text-lg">
                "I started Freedom Biz Club because I watched countless talented shop owners
                and service providers lose customers to competitors who simply had a stronger
                online presence not a better product."
              </p>
              <footer className="mt-4">
                <cite className="not-italic text-sm font-semibold text-white">Mohammed Naheem</cite>
              </footer>
            </blockquote>


            {/* Credential list */}
            <ul className="mt-8 space-y-3">
              {credentials.map((c) => (
                <li key={c.label} className="flex items-center gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-indigo-500/10 text-lg">
                    {c.icon}
                  </span>
                  <span className="text-sm text-slate-300 sm:text-base">{c.label}</span>
                </li>
              ))}
            </ul>

            {/* CTA */}
            {/* <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              <a
                href="#book"
                id="mentor-cta-primary"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-indigo-500 to-violet-600 px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-indigo-500/25 transition hover:scale-[1.02] hover:from-indigo-400 hover:to-violet-500"
              >
                Book a call with Naheem
              </a>
              <a
                href={whatsappUrl()}
                target="_blank"
                rel="noopener noreferrer"
                id="mentor-cta-whatsapp"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-white/15 bg-white/5 px-7 py-3.5 text-sm font-semibold text-white transition hover:border-white/25 hover:bg-white/10"
              >
                <svg className="h-4 w-4 text-emerald-400" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.435 9.884-9.883 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
                Chat on WhatsApp
              </a>
            </div> */}
          </div>
        </div>
      </div>
    </section>
  )
}
