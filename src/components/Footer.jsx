import { site } from '../config/site'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-white/8 py-10 sm:py-12">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 sm:flex-row sm:px-6">
        <div className="flex items-center gap-2.5">
          <img src="/logo2.png" alt="Freedom Biz Club logo" className="h-12 w-auto" />
        </div>
        <p className="text-center text-sm text-slate-500">
          © {year} {site.name}. Helping local businesses thrive online.
        </p>
      </div>
    </footer>
  )
}
