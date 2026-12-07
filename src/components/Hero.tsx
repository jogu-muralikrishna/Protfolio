import { motion } from 'framer-motion'
import { ArrowDownRight, FileDown } from 'lucide-react'
import { useState } from 'react'
import { usePortfolio } from '../context/PortfolioContext'
import { generateResumePdf } from '../utils/generateResumePdf'
import { GitHubIcon, LinkedInIcon } from './SocialIcons'

export function Hero() {
  const { data } = usePortfolio()
  const { hero, contact } = data
  const hasAvatar = Boolean(hero.avatarUrl && hero.avatarUrl.trim().length > 0)
  const [downloading, setDownloading] = useState(false)

  const handleDownloadResume = async () => {
    const url = hero.resumeUrl?.trim()

    const safeFileName = `${hero.name.replace(/\s+/g, '_')}_Resume.pdf`

    if (url && url.startsWith('data:application/pdf')) {
      const a = document.createElement('a')
      a.href = url
      a.download = safeFileName
      a.click()
      return
    }

    if (url && (url.startsWith('http://') || url.startsWith('https://'))) {
      window.open(url, '_blank', 'noopener,noreferrer')
      return
    }

    setDownloading(true)
    try {
      if (url) {
        const res = await fetch(url)
        const contentType = res.headers.get('content-type') || ''
        if (res.ok && contentType.toLowerCase().includes('pdf')) {
          const blob = await res.blob()
          const objectUrl = URL.createObjectURL(blob)
          const a = document.createElement('a')
          a.href = objectUrl
          a.download = safeFileName
          a.click()
          URL.revokeObjectURL(objectUrl)
          return
        }
      }
      // Fall back to generating a clean, ATS-friendly PDF from live portfolio data
      generateResumePdf(data)
    } catch {
      generateResumePdf(data)
    } finally {
      setDownloading(false)
    }
  }

  return (
    <section
      id="top"
      className="relative mx-auto max-w-5xl px-5 pb-20 pt-32 sm:px-8 sm:pt-40 sm:pb-24"
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="flex flex-col-reverse items-start justify-between gap-12 md:flex-row md:items-center"
      >
        <div className="max-w-2xl flex-1">
          <p
            className="font-mono text-xs font-medium uppercase tracking-widest"
            style={{ color: 'var(--accent-color)' }}
          >
            {hero.degreeBranch}
          </p>

          <h1 className="mt-4 text-4xl font-medium tracking-tight text-white/95 sm:text-6xl sm:leading-[1.08]">
            {hero.name}
          </h1>

          <div
            className="my-6 h-px w-24"
            style={{
              background:
                'linear-gradient(to right, var(--accent-color), transparent)',
            }}
          />

          <p className="text-base font-light leading-relaxed text-white/60 sm:text-lg">
            {hero.intro}
          </p>

          {hero.careerInterests.length > 0 && (
            <div className="mt-6 flex flex-wrap items-center gap-2">
              <span className="mr-1 font-mono text-xs uppercase tracking-wider text-white/40">
                Focus:
              </span>
              {hero.careerInterests.map((interest) => (
                <span
                  key={interest}
                  className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-medium text-white/80 backdrop-blur-md"
                >
                  {interest}
                </span>
              ))}
            </div>
          )}

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium text-black transition-opacity hover:opacity-90"
              style={{ backgroundColor: 'var(--accent-color)' }}
            >
              View Projects
              <ArrowDownRight className="h-4 w-4" />
            </a>

            <button
              type="button"
              onClick={handleDownloadResume}
              disabled={downloading}
              className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-5 py-2.5 text-sm font-medium text-white/85 backdrop-blur-md transition-all hover:bg-white/10 hover:text-white disabled:opacity-60"
            >
              <FileDown className="h-4 w-4" />
              {downloading ? 'Preparing PDF...' : 'Download Resume (PDF)'}
            </button>

            <div className="flex items-center gap-2 sm:ml-1">
              {contact.github && (
                <a
                  href={contact.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub profile"
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3.5 py-2.5 text-sm font-medium text-white/75 backdrop-blur-md transition-all hover:bg-white/10 hover:text-white"
                >
                  <GitHubIcon className="h-4 w-4" />
                  <span className="hidden sm:inline">GitHub</span>
                </a>
              )}

              {contact.linkedin && (
                <a
                  href={contact.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn profile"
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3.5 py-2.5 text-sm font-medium text-white/75 backdrop-blur-md transition-all hover:bg-white/10 hover:text-white"
                >
                  <LinkedInIcon className="h-4 w-4" />
                  <span className="hidden sm:inline">LinkedIn</span>
                </a>
              )}
            </div>
          </div>
        </div>

        {hasAvatar && (
          <div className="shrink-0">
            <div className="rounded-2xl border border-white/15 bg-white/5 p-1.5 backdrop-blur-md">
              <img
                src={hero.avatarUrl}
                alt={hero.name}
                className="h-36 w-36 rounded-xl object-cover sm:h-44 sm:w-44"
              />
            </div>
          </div>
        )}
      </motion.div>
    </section>
  )
}
