import { ArrowUpRight, Check, Code2, Copy, Mail } from 'lucide-react'
import { useState } from 'react'
import { usePortfolio } from '../context/PortfolioContext'
import { SectionWrapper } from './SectionWrapper'
import { GitHubIcon, LinkedInIcon } from './SocialIcons'

export function ContactSection() {
  const { data } = usePortfolio()
  const { contact } = data
  const [copied, setCopied] = useState(false)

  if (!contact.email && !contact.github && !contact.linkedin && !contact.leetcode) {
    return null
  }

  const handleCopyEmail = async () => {
    if (!contact.email) return
    try {
      await navigator.clipboard.writeText(contact.email)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2000)
    } catch {
      // Fallback if clipboard is unavailable
    }
  }

  return (
    <SectionWrapper
      id="contact"
      index="07"
      title="Contact"
      subtitle="Open to internship opportunities, collaborative projects, and software / AI-ML discussions."
    >
      <div
        className="rounded-xl border p-6 sm:p-8"
        style={{
          backgroundColor: 'var(--bg-surface)',
          borderColor: 'var(--border-color)',
        }}
      >
        {contact.email && (
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <p
                className="font-mono text-xs uppercase tracking-wider"
                style={{ color: 'var(--text-secondary)' }}
              >
                Direct Email
              </p>
              <a
                href={`mailto:${contact.email}`}
                className="mt-1 inline-block text-base font-semibold hover:underline sm:text-lg"
                style={{ color: 'var(--text-primary)' }}
              >
                {contact.email}
              </a>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-1.5 rounded-lg border px-3.5 py-2 text-sm font-medium transition-colors hover:bg-white/[0.05]"
                style={{
                  borderColor: 'var(--border-color)',
                  color: 'var(--text-primary)',
                }}
              >
                {copied ? (
                  <>
                    <Check className="h-4 w-4 text-emerald-600" />
                    Copied
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4" />
                    Copy Email
                  </>
                )}
              </button>

              <a
                href={`mailto:${contact.email}`}
                className="inline-flex items-center gap-1.5 rounded-lg px-4 py-2 text-sm font-semibold text-slate-950 transition-opacity hover:opacity-90"
                style={{ backgroundColor: 'var(--accent-color)' }}
              >
                <Mail className="h-4 w-4" />
                Send Email
              </a>
            </div>
          </div>
        )}

        <div
          className="mt-6 flex flex-wrap items-center gap-3 border-t pt-6"
          style={{ borderColor: 'var(--border-color)' }}
        >
          {contact.github && (
            <a
              href={contact.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border px-3.5 py-2 text-sm font-medium transition-colors hover:bg-white/[0.05]"
              style={{
                borderColor: 'var(--border-color)',
                color: 'var(--text-primary)',
              }}
            >
              <GitHubIcon className="h-4 w-4" />
              GitHub
              <ArrowUpRight className="h-3.5 w-3.5 opacity-60" />
            </a>
          )}

          {contact.linkedin && (
            <a
              href={contact.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border px-3.5 py-2 text-sm font-medium transition-colors hover:bg-white/[0.05]"
              style={{
                borderColor: 'var(--border-color)',
                color: 'var(--text-primary)',
              }}
            >
              <LinkedInIcon className="h-4 w-4" />
              LinkedIn
              <ArrowUpRight className="h-3.5 w-3.5 opacity-60" />
            </a>
          )}

          {contact.leetcode && (
            <a
              href={contact.leetcode}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border px-3.5 py-2 text-sm font-medium transition-colors hover:bg-white/[0.05]"
              style={{
                borderColor: 'var(--border-color)',
                color: 'var(--text-primary)',
              }}
            >
              <Code2 className="h-4 w-4" />
              LeetCode
              <ArrowUpRight className="h-3.5 w-3.5 opacity-60" />
            </a>
          )}

          {contact.other?.map(
            (link) =>
              link.label &&
              link.url && (
                <a
                  key={link.url}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border px-3.5 py-2 text-sm font-medium transition-colors hover:bg-white/[0.05]"
                  style={{
                    borderColor: 'var(--border-color)',
                    color: 'var(--text-primary)',
                  }}
                >
                  {link.label}
                  <ArrowUpRight className="h-3.5 w-3.5 opacity-60" />
                </a>
              ),
          )}
        </div>
      </div>
    </SectionWrapper>
  )
}
