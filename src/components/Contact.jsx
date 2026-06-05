import { mailUrl, site, telUrl, whatsappUrl } from '../config/site'
import { useInView } from '../hooks/useInView'

export default function Contact() {
  const [ref, visible] = useInView()

  return (
    <section id="contact" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div
          ref={ref}
          className={`mx-auto max-w-2xl text-center transition-all duration-700 ${
            visible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
          }`}
        >
          <p className="text-sm font-semibold uppercase tracking-widest text-[#f0dd31]">
            Get in touch
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Prefer to reach out directly?
          </h2>
          <p className="mt-4 text-base text-slate-400 sm:text-lg">
            I usually reply within one business day.
          </p>
        </div>

        <div
          className={`mt-12 grid gap-4 sm:grid-cols-3 sm:gap-6 transition-all duration-700 ${
            visible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
          }`}
          style={{ transitionDelay: visible ? '120ms' : '0ms' }}
        >
          <a
            href={mailUrl()}
            className="contact-card group"
            aria-label={`Email ${site.email}`}
          >
            <span className="contact-icon text-[#f0dd31]">
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
              </svg>
            </span>
            <span className="text-xs font-medium uppercase tracking-wider text-slate-500">Email</span>
            <span className="mt-1 text-sm font-semibold text-white group-hover:text-[#f0dd31] sm:text-base">
              {site.email}
            </span>
          </a>

          <a
            href={whatsappUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="contact-card group"
            aria-label={`WhatsApp ${site.phoneDisplay}`}
          >
            <span className="contact-icon text-[#f0dd31]">
              <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.435 9.884-9.883 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
              </svg>
            </span>
            <span className="text-xs font-medium uppercase tracking-wider text-slate-500">WhatsApp</span>
            <span className="mt-1 text-sm font-semibold text-white group-hover:text-[#f0dd31] sm:text-base">
              {site.phoneDisplay}
            </span>
          </a>

          <a
            href={telUrl()}
            className="contact-card group"
            aria-label={`Call ${site.phoneDisplay}`}
          >
            <span className="contact-icon text-[#f0dd31]">
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
              </svg>
            </span>
            <span className="text-xs font-medium uppercase tracking-wider text-slate-500">Call</span>
            <span className="mt-1 text-sm font-semibold text-white group-hover:text-[#f0dd31] sm:text-base">
              {site.phoneDisplay}
            </span>
          </a>
        </div>

        <p className="mt-10 text-center text-sm text-slate-500">
          Based in <span className="text-slate-400">{site.location}</span>
        </p>
      </div>
    </section>
  )
}
