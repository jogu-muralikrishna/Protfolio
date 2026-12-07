import { ArrowUpRight, Award, Download, Eye, X } from 'lucide-react'
import { useState } from 'react'
import { usePortfolio } from '../context/PortfolioContext'
import type { CertificationItem } from '../types/portfolio'
import { SectionWrapper } from './SectionWrapper'

export function CertificationsSection() {
  const { data } = usePortfolio()
  const certs = data.certifications.filter((c) => c.title.trim().length > 0)
  const [activeCert, setActiveCert] = useState<CertificationItem | null>(null)

  if (certs.length === 0) return null

  const isPdf = (url?: string, fileName?: string) => {
    if (!url) return false
    return (
      url.startsWith('data:application/pdf') ||
      url.toLowerCase().endsWith('.pdf') ||
      Boolean(fileName?.toLowerCase().endsWith('.pdf'))
    )
  }

  return (
    <SectionWrapper id="certifications" index="05" title="Certifications">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {certs.map((cert) => {
          const hasFile = Boolean(
            cert.certificateFileUrl && cert.certificateFileUrl.trim().length > 0,
          )
          const hasUrl = Boolean(
            cert.credentialUrl && cert.credentialUrl.trim().length > 0,
          )
          const pdfFile = isPdf(cert.certificateFileUrl, cert.certificateFileName)

          return (
            <div
              key={cert.id}
              className="flex flex-col justify-between rounded-xl border p-5 transition-colors hover:border-white/20"
              style={{
                backgroundColor: 'var(--bg-surface)',
                borderColor: 'var(--border-color)',
              }}
            >
              <div>
                {hasFile && !pdfFile && (
                  <button
                    type="button"
                    onClick={() => setActiveCert(cert)}
                    className="mb-4 block w-full overflow-hidden rounded-lg border text-left"
                    style={{ borderColor: 'var(--border-color)' }}
                  >
                    <img
                      src={cert.certificateFileUrl}
                      alt={cert.title}
                      className="h-36 w-full object-cover transition-transform duration-300 hover:scale-[1.02]"
                    />
                  </button>
                )}

                <div className="flex items-start gap-3">
                  <Award
                    className="mt-0.5 h-5 w-5 shrink-0"
                    style={{ color: 'var(--accent-color)' }}
                  />
                  <div>
                    <h3
                      className="text-sm font-semibold"
                      style={{ color: 'var(--text-primary)' }}
                    >
                      {cert.title}
                    </h3>
                    {(cert.issuer || cert.year) && (
                      <p
                        className="mt-1 text-xs"
                        style={{ color: 'var(--text-secondary)' }}
                      >
                        {[cert.issuer, cert.year].filter(Boolean).join(' · ')}
                      </p>
                    )}
                  </div>
                </div>
              </div>

              {(hasFile || hasUrl) && (
                <div className="mt-4 flex flex-wrap items-center gap-3 pt-1">
                  {hasFile && (
                    <button
                      type="button"
                      onClick={() => setActiveCert(cert)}
                      className="inline-flex items-center gap-1.5 text-xs font-medium hover:underline"
                      style={{ color: 'var(--accent-color)' }}
                    >
                      <Eye className="h-3.5 w-3.5" />
                      View Certificate
                    </button>
                  )}

                  {hasUrl && (
                    <a
                      href={cert.credentialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-medium hover:underline"
                      style={{ color: 'var(--accent-color)' }}
                    >
                      Verify Credential
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  )}
                </div>
              )}
            </div>
          )
        })}
      </div>

      {activeCert && activeCert.certificateFileUrl && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label={activeCert.title}
          onClick={() => setActiveCert(null)}
        >
          <div
            className="flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-xl border"
            style={{
              backgroundColor: 'var(--bg-surface)',
              borderColor: 'var(--border-color)',
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <div
              className="flex items-center justify-between border-b px-5 py-3.5"
              style={{ borderColor: 'var(--border-color)' }}
            >
              <div>
                <h3
                  className="text-sm font-semibold"
                  style={{ color: 'var(--text-primary)' }}
                >
                  {activeCert.title}
                </h3>
                {activeCert.issuer && (
                  <p
                    className="text-xs"
                    style={{ color: 'var(--text-secondary)' }}
                  >
                    {activeCert.issuer}
                  </p>
                )}
              </div>

              <div className="flex items-center gap-2">
                <a
                  href={activeCert.certificateFileUrl}
                  download={activeCert.certificateFileName || `${activeCert.title}`}
                  className="inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium hover:bg-white/[0.05]"
                  style={{
                    borderColor: 'var(--border-color)',
                    color: 'var(--text-primary)',
                  }}
                >
                  <Download className="h-3.5 w-3.5" />
                  Download
                </a>
                <button
                  type="button"
                  onClick={() => setActiveCert(null)}
                  aria-label="Close certificate preview"
                  className="rounded-lg border p-1.5 hover:bg-white/[0.05]"
                  style={{
                    borderColor: 'var(--border-color)',
                    color: 'var(--text-secondary)',
                  }}
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="flex-1 overflow-auto p-4">
              {isPdf(
                activeCert.certificateFileUrl,
                activeCert.certificateFileName,
              ) ? (
                <iframe
                  src={activeCert.certificateFileUrl}
                  title={activeCert.title}
                  className="h-[72vh] w-full rounded-lg border"
                  style={{ borderColor: 'var(--border-color)' }}
                />
              ) : (
                <img
                  src={activeCert.certificateFileUrl}
                  alt={activeCert.title}
                  className="mx-auto max-h-[72vh] rounded-lg object-contain"
                />
              )}
            </div>
          </div>
        </div>
      )}
    </SectionWrapper>
  )
}
