import { usePortfolio } from '../context/PortfolioContext'
import { SectionWrapper } from './SectionWrapper'

export function AboutSection() {
  const { data } = usePortfolio()
  const paragraphs = data.about.paragraphs.filter((p) => p.trim().length > 0)

  if (paragraphs.length === 0) return null

  return (
    <SectionWrapper id="about" index="01" title="About Me">
      <div className="max-w-3xl space-y-4">
        {paragraphs.map((paragraph, idx) => (
          <p
            key={idx}
            className="text-base leading-relaxed"
            style={{ color: 'var(--text-secondary)' }}
          >
            {paragraph}
          </p>
        ))}
      </div>
    </SectionWrapper>
  )
}
