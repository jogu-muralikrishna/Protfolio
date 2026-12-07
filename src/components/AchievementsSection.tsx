import { Trophy } from 'lucide-react'
import { usePortfolio } from '../context/PortfolioContext'
import { SectionWrapper } from './SectionWrapper'

export function AchievementsSection() {
  const { data } = usePortfolio()
  const achievements = data.achievements.filter(
    (a) => a.title.trim().length > 0,
  )

  if (achievements.length === 0) return null

  return (
    <SectionWrapper id="achievements" index="06" title="Achievements">
      <div className="space-y-4">
        {achievements.map((item) => (
          <div
            key={item.id}
            className="flex items-start justify-between gap-4 rounded-xl border p-5"
            style={{
              backgroundColor: 'var(--bg-surface)',
              borderColor: 'var(--border-color)',
            }}
          >
            <div className="flex items-start gap-3">
              <Trophy
                className="mt-0.5 h-5 w-5 shrink-0"
                style={{ color: 'var(--accent-color)' }}
              />
              <div>
                <h3
                  className="text-sm font-semibold sm:text-base"
                  style={{ color: 'var(--text-primary)' }}
                >
                  {item.title}
                </h3>
                {item.description && (
                  <p
                    className="mt-1 text-sm"
                    style={{ color: 'var(--text-secondary)' }}
                  >
                    {item.description}
                  </p>
                )}
              </div>
            </div>
            {item.year && (
              <span
                className="shrink-0 font-mono text-xs"
                style={{ color: 'var(--text-secondary)' }}
              >
                {item.year}
              </span>
            )}
          </div>
        ))}
      </div>
    </SectionWrapper>
  )
}
