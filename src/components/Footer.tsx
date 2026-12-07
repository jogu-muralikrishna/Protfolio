import { Lock } from 'lucide-react'
import { usePortfolio } from '../context/PortfolioContext'

const CURRENT_YEAR = new Date().getFullYear()

interface FooterProps {
  onOpenAdmin: () => void
}

export function Footer({ onOpenAdmin }: FooterProps) {
  const { data } = usePortfolio()

  return (
    <footer className="relative z-10 border-t border-white/10">
      <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-3 px-5 py-8 text-xs sm:flex-row sm:px-8">
        <p className="text-white/45">
          © {CURRENT_YEAR} {data.hero.name}.
        </p>

        <button
          type="button"
          onClick={onOpenAdmin}
          className="inline-flex items-center gap-1.5 font-medium text-white/55 transition-colors hover:text-white"
        >
          <Lock className="h-3.5 w-3.5" />
          Edit Portfolio (Admin)
        </button>
      </div>
    </footer>
  )
}
