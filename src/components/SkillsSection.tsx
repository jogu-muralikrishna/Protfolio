import { usePortfolio } from '../context/PortfolioContext'
import { SectionWrapper } from './SectionWrapper'

export function SkillsSection() {
  const { data } = usePortfolio()
  const nonEmptyCategories = data.skills.filter(
    (cat) => cat.items.filter((i) => i.trim().length > 0).length > 0,
  )

  if (nonEmptyCategories.length === 0) return null

  return (
    <SectionWrapper id="skills" index="03" title="Technical Skills">
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {nonEmptyCategories.map((category) => (
          <div
            key={category.id}
            className="rounded-xl border p-5 transition-colors hover:border-white/20"
            style={{
              backgroundColor: 'var(--bg-surface)',
              borderColor: 'var(--border-color)',
            }}
          >
            <h3
              className="text-sm font-semibold tracking-tight"
              style={{ color: 'var(--text-primary)' }}
            >
              {category.category}
            </h3>
            <div className="mt-3.5 flex flex-wrap gap-2">
              {category.items
                .filter((item) => item.trim().length > 0)
                .map((skill) => (
                  <span
                    key={skill}
                    className="rounded-md border px-2.5 py-1 text-xs font-medium transition-colors"
                    style={{
                      backgroundColor: 'var(--bg-page)',
                      borderColor: 'var(--border-color)',
                      color: 'var(--text-secondary)',
                    }}
                  >
                    {skill}
                  </span>
                ))}
            </div>
          </div>
        ))}
      </div>
    </SectionWrapper>
  )
}
