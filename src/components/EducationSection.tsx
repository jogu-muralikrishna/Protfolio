import { GraduationCap } from 'lucide-react'
import { usePortfolio } from '../context/PortfolioContext'
import { SectionWrapper } from './SectionWrapper'

export function EducationSection() {
  const { data } = usePortfolio()
  const { education } = data

  if (!education.college.trim()) return null

  return (
    <SectionWrapper id="education" index="02" title="Education">
      <div
        className="rounded-xl border p-6 transition-colors hover:border-white/20"
        style={{
          backgroundColor: 'var(--bg-surface)',
          borderColor: 'var(--border-color)',
        }}
      >
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
          <div className="flex items-start gap-3.5">
            <div
              className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border"
              style={{
                borderColor: 'var(--border-color)',
                color: 'var(--accent-color)',
              }}
            >
              <GraduationCap className="h-5 w-5" />
            </div>

            <div>
              <h3
                className="text-base font-semibold sm:text-lg"
                style={{ color: 'var(--text-primary)' }}
              >
                {education.college}
              </h3>
              <p
                className="mt-1 text-sm font-medium"
                style={{ color: 'var(--text-secondary)' }}
              >
                {education.degree}
                {education.branch ? ` — ${education.branch}` : ''}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 sm:flex-col sm:items-end sm:gap-1.5">
            {education.duration && (
              <span
                className="font-mono text-xs font-medium"
                style={{ color: 'var(--text-secondary)' }}
              >
                {education.duration}
              </span>
            )}
            {education.cgpa && education.cgpa.trim().length > 0 && (
              <span
                className="rounded-md border px-2.5 py-0.5 font-mono text-xs font-medium"
                style={{
                  borderColor: 'var(--border-color)',
                  color: 'var(--accent-color)',
                }}
              >
                CGPA: {education.cgpa}
              </span>
            )}
          </div>
        </div>
      </div>
    </SectionWrapper>
  )
}
