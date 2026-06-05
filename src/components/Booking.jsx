import { useState } from 'react'
import { timeSlots, whatsappUrl } from '../config/site'
import { useInView } from '../hooks/useInView'

export default function Booking() {
  const [ref, visible] = useInView()
  const [form, setForm] = useState({
    name: '',
    email: '',
    business: '',
    date: '',
    time: '',
    goal: '',
  })
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const message = [
      'Hi! I would like to book a free strategy call.',
      '',
      `Name: ${form.name}`,
      `Email: ${form.email}`,
      `Business: ${form.business}`,
      `Preferred date: ${form.date}`,
      `Preferred time: ${form.time}`,
      `Goal: ${form.goal}`,
    ].join('\n')

    window.open(whatsappUrl(message), '_blank', 'noopener,noreferrer')
    setSubmitted(true)
  }

  return (
    <section id="book" className="relative py-20 sm:py-28">
      <div className="absolute inset-0 bg-gradient-to-b from-indigo-950/10 via-transparent to-transparent" />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid items-start gap-12 lg:grid-cols-2 lg:gap-16">
          <div
            ref={ref}
            className={`transition-all duration-700 ${
              visible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
            }`}
          >
            <p className="text-sm font-semibold uppercase tracking-widest text-[#f0dd31]">
              Free 30-min call
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Let&apos;s plan your move online — together.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-400 sm:text-lg">
              No pressure, no sales pitch. Just a clear conversation about where your business
              is and the simplest next step to grow online.
            </p>

            <ul className="mt-8 space-y-3">
              {[
                '30 minutes, focused on your business',
                'Online via Google Meet',
                'You leave with at least one actionable insight',
              ].map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm text-slate-400 sm:text-base">
                  <svg
                    className="mt-0.5 h-5 w-5 shrink-0 text-[#f0dd31]"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div
            className={`rounded-2xl border border-white/10 bg-[#161b27]/80 p-6 shadow-2xl backdrop-blur-sm sm:p-8 transition-all duration-700 ${
              visible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
            }`}
            style={{ transitionDelay: visible ? '150ms' : '0ms' }}
          >
            <h3 className="text-lg font-semibold text-white sm:text-xl">
              Book your free strategy call
            </h3>

            {submitted ? (
              <div className="mt-6 rounded-xl border border-[#f0dd31]/30 bg-[#f0dd31]/10 p-6 text-center">
                <p className="text-lg font-semibold text-[#f0dd31]">Opening WhatsApp…</p>
                <p className="mt-2 text-sm text-slate-400">
                  Send the pre-filled message to confirm your call. You can also{' '}
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="text-[#f0dd31] underline"
                  >
                    edit and resubmit
                  </button>
                  .
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                <div>
                  <label htmlFor="name" className="mb-1.5 block text-xs font-medium text-slate-400">
                    Your name
                  </label>
                  <input
                    id="name"
                    name="name"
                    required
                    value={form.name}
                    onChange={handleChange}
                    className="input-field"
                    placeholder="John Smith"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="mb-1.5 block text-xs font-medium text-slate-400">
                    Email
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    value={form.email}
                    onChange={handleChange}
                    className="input-field"
                    placeholder="you@business.com"
                  />
                </div>
                <div>
                  <label
                    htmlFor="business"
                    className="mb-1.5 block text-xs font-medium text-slate-400"
                  >
                    Business name
                  </label>
                  <input
                    id="business"
                    name="business"
                    required
                    value={form.business}
                    onChange={handleChange}
                    className="input-field"
                    placeholder="Your Business Ltd."
                  />
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="date" className="mb-1.5 block text-xs font-medium text-slate-400">
                      Preferred date
                    </label>
                    <input
                      id="date"
                      name="date"
                      type="date"
                      required
                      value={form.date}
                      onChange={handleChange}
                      className="input-field"
                    />
                  </div>
                  <div>
                    <label htmlFor="time" className="mb-1.5 block text-xs font-medium text-slate-400">
                      Preferred time
                    </label>
                    <select
                      id="time"
                      name="time"
                      required
                      value={form.time}
                      onChange={handleChange}
                      className="input-field"
                    >
                      <option value="">Pick a time</option>
                      {timeSlots.map((t) => (
                        <option key={t} value={t}>
                          {t}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
                <div>
                  <label htmlFor="goal" className="mb-1.5 block text-xs font-medium text-slate-400">
                    What do you want to achieve?
                  </label>
                  <textarea
                    id="goal"
                    name="goal"
                    required
                    rows={3}
                    value={form.goal}
                    onChange={handleChange}
                    className="input-field resize-none"
                    placeholder="Tell me about your business goals..."
                  />
                </div>
                <button type="submit" className="btn-primary w-full">
                  Confirm my free call
                </button>
                <p className="text-center text-xs text-slate-500">
                  By booking, you agree to be contacted by email about your session.
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
