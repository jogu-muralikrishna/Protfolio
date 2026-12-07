import {
  ArrowLeft,
  CheckCircle2,
  Copy,
  Download,
  Eye,
  EyeOff,
  KeyRound,
  Lock,
  LogOut,
  Plus,
  RotateCcw,
  Save,
  Trash2,
} from 'lucide-react'
import React, { useState } from 'react'
import { usePortfolio } from '../context/PortfolioContext'
import defaultData from '../data/portfolioData.json'
import type { PortfolioData } from '../types/portfolio'
import {
  getStoredPasswordHash,
  isEnvPasswordConfigured,
  setLocalAdminPassword,
  verifyAdminPassword,
} from '../utils/auth'

interface AdminPanelProps {
  onBack: () => void
}

type AdminTab =
  | 'profile'
  | 'education-skills'
  | 'projects'
  | 'certs-achievements'
  | 'contact'
  | 'theme-security'

export function AdminPanel({ onBack }: AdminPanelProps) {
  const { data, hasLocalOverrides, savePortfolio, resetToDefault } =
    usePortfolio()

  const [hasPassword, setHasPassword] = useState<boolean>(() =>
    Boolean(getStoredPasswordHash()),
  )
  const [unlocked, setUnlocked] = useState(false)

  // Auth form state
  const [passwordInput, setPasswordInput] = useState('')
  const [confirmInput, setConfirmInput] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [authError, setAuthError] = useState('')

  // Editor state
  const [draft, setDraft] = useState<PortfolioData>(() =>
    structuredClone(data),
  )
  const [activeTab, setActiveTab] = useState<AdminTab>('profile')
  const [saveMessage, setSaveMessage] = useState('')
  const [saving, setSaving] = useState(false)

  // Password change state
  const [newPassword, setNewPassword] = useState('')
  const [confirmNewPassword, setConfirmNewPassword] = useState('')
  const [passwordStatus, setPasswordStatus] = useState('')
  const [generatedHash, setGeneratedHash] = useState('')

  const handleSetupPassword = async (e: React.FormEvent) => {
    e.preventDefault()
    setAuthError('')
    if (passwordInput.length < 6) {
      setAuthError('Password must be at least 6 characters.')
      return
    }
    if (passwordInput !== confirmInput) {
      setAuthError('Passwords do not match.')
      return
    }
    await setLocalAdminPassword(passwordInput)
    setHasPassword(true)
    setUnlocked(true)
    setPasswordInput('')
    setConfirmInput('')
  }

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setAuthError('')
    const ok = await verifyAdminPassword(passwordInput)
    if (!ok) {
      setAuthError('Incorrect password. Please try again.')
      return
    }
    setUnlocked(true)
    setPasswordInput('')
  }

  const handleSave = async () => {
    setSaving(true)
    setSaveMessage('')
    const result = await savePortfolio(draft)
    setSaving(false)
    if (result.savedToFile) {
      setSaveMessage(
        'Saved to src/data/portfolioData.json on disk and updated browser preview.',
      )
    } else if (result.savedToBrowser) {
      setSaveMessage(
        'Saved to this browser. Download portfolioData.json to commit changes for all visitors.',
      )
    }
  }

  const handleDownloadJson = () => {
    const blob = new Blob([`${JSON.stringify(draft, null, 2)}\n`], {
      type: 'application/json',
    })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'portfolioData.json'
    a.click()
    URL.revokeObjectURL(url)
  }

  const handleReset = () => {
    resetToDefault()
    setDraft(structuredClone(defaultData as PortfolioData))
    setSaveMessage('Reset to default portfolioData.json.')
  }

  const handleChangePassword = async (e: React.FormEvent) => {
    e.preventDefault()
    setPasswordStatus('')
    if (newPassword.length < 6) {
      setPasswordStatus('New password must be at least 6 characters.')
      return
    }
    if (newPassword !== confirmNewPassword) {
      setPasswordStatus('Passwords do not match.')
      return
    }
    const hash = await setLocalAdminPassword(newPassword)
    setGeneratedHash(hash)
    setNewPassword('')
    setConfirmNewPassword('')
    setPasswordStatus(
      isEnvPasswordConfigured()
        ? 'VITE_ADMIN_PASSWORD_HASH is set in environment variables. Copy the hash below to update your .env / Vercel config.'
        : 'Admin password updated for this browser. You can also copy the hash below for Vercel deployment.',
    )
  }

  if (!unlocked) {
    return (
      <div
        className="flex min-h-screen items-center justify-center px-5 py-12"
        style={{ backgroundColor: 'var(--bg-page)' }}
      >
        <div
          className="w-full max-w-md rounded-xl border p-6 sm:p-8"
          style={{
            backgroundColor: 'var(--bg-surface)',
            borderColor: 'var(--border-color)',
          }}
        >
          <button
            type="button"
            onClick={onBack}
            className="mb-6 inline-flex items-center gap-1.5 text-xs font-medium hover:underline"
            style={{ color: 'var(--text-secondary)' }}
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to Portfolio
          </button>

          <div className="flex items-center gap-2.5">
            <div
              className="flex h-9 w-9 items-center justify-center rounded-lg border"
              style={{
                borderColor: 'var(--border-color)',
                color: 'var(--accent-color)',
              }}
            >
              <Lock className="h-4 w-4" />
            </div>
            <div>
              <h1
                className="text-lg font-semibold"
                style={{ color: 'var(--text-primary)' }}
              >
                {hasPassword ? 'Admin Login' : 'Set Admin Password'}
              </h1>
              <p className="text-xs" style={{ color: 'var(--text-secondary)' }}>
                {hasPassword
                  ? 'Enter your password to edit portfolio content.'
                  : 'Create your own password to protect the admin editor.'}
              </p>
            </div>
          </div>

          <form
            onSubmit={hasPassword ? handleLogin : handleSetupPassword}
            className="mt-6 space-y-4"
          >
            <div>
              <label
                htmlFor="admin-password"
                className="block text-xs font-medium"
                style={{ color: 'var(--text-primary)' }}
              >
                {hasPassword ? 'Password' : 'New Password (min 6 characters)'}
              </label>
              <div className="relative mt-1.5">
                <input
                  id="admin-password"
                  type={showPassword ? 'text' : 'password'}
                  value={passwordInput}
                  onChange={(e) => setPasswordInput(e.target.value)}
                  required
                  autoFocus
                  className="w-full rounded-lg border px-3 py-2 pr-10 text-sm outline-none focus:ring-2 focus:ring-red-500/30"
                  style={{
                    backgroundColor: 'var(--bg-page)',
                    borderColor: 'var(--border-color)',
                    color: 'var(--text-primary)',
                  }}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  className="absolute right-2.5 top-2.5"
                  style={{ color: 'var(--text-secondary)' }}
                >
                  {showPassword ? (
                    <EyeOff className="h-4 w-4" />
                  ) : (
                    <Eye className="h-4 w-4" />
                  )}
                </button>
              </div>
            </div>

            {!hasPassword && (
              <div>
                <label
                  htmlFor="admin-password-confirm"
                  className="block text-xs font-medium"
                  style={{ color: 'var(--text-primary)' }}
                >
                  Confirm Password
                </label>
                <input
                  id="admin-password-confirm"
                  type={showPassword ? 'text' : 'password'}
                  value={confirmInput}
                  onChange={(e) => setConfirmInput(e.target.value)}
                  required
                  className="mt-1.5 w-full rounded-lg border px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-red-500/30"
                  style={{
                    backgroundColor: 'var(--bg-page)',
                    borderColor: 'var(--border-color)',
                    color: 'var(--text-primary)',
                  }}
                />
              </div>
            )}

            {authError && (
              <p className="text-xs font-medium text-red-400">{authError}</p>
            )}

            <button
              type="submit"
              className="w-full rounded-lg px-4 py-2.5 text-sm font-semibold text-slate-950 transition-opacity hover:opacity-90"
              style={{ backgroundColor: 'var(--accent-color)' }}
            >
              {hasPassword ? 'Unlock Admin Panel' : 'Save Password & Continue'}
            </button>
          </form>
        </div>
      </div>
    )
  }

  const tabs: { id: AdminTab; label: string }[] = [
    { id: 'profile', label: 'Profile & About' },
    { id: 'education-skills', label: 'Education & Skills' },
    { id: 'projects', label: 'Projects' },
    { id: 'certs-achievements', label: 'Certs & Achievements' },
    { id: 'contact', label: 'Contact & Links' },
    { id: 'theme-security', label: 'Theme & Password' },
  ]

  return (
    <div
      className="min-h-screen pb-16"
      style={{ backgroundColor: 'var(--bg-page)' }}
    >
      <header
        className="sticky top-0 z-30 border-b"
        style={{
          backgroundColor: 'var(--bg-surface)',
          borderColor: 'var(--border-color)',
        }}
      >
        <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-3 px-5 py-3.5 sm:px-8">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onBack}
              className="inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium hover:bg-white/[0.05]"
              style={{
                borderColor: 'var(--border-color)',
                color: 'var(--text-primary)',
              }}
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              View Portfolio
            </button>
            <h1
              className="text-sm font-semibold sm:text-base"
              style={{ color: 'var(--text-primary)' }}
            >
              Portfolio Admin
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleDownloadJson}
              className="inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium hover:bg-white/[0.05]"
              style={{
                borderColor: 'var(--border-color)',
                color: 'var(--text-primary)',
              }}
            >
              <Download className="h-3.5 w-3.5" />
              Export JSON
            </button>

            {hasLocalOverrides && (
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium hover:bg-white/[0.05]"
                style={{
                  borderColor: 'var(--border-color)',
                  color: 'var(--text-secondary)',
                }}
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Reset
              </button>
            )}

            <button
              type="button"
              onClick={handleSave}
              disabled={saving}
              className="inline-flex items-center gap-1.5 rounded-lg px-3.5 py-1.5 text-xs font-semibold text-slate-950 transition-opacity hover:opacity-90 disabled:opacity-60"
              style={{ backgroundColor: 'var(--accent-color)' }}
            >
              <Save className="h-3.5 w-3.5" />
              {saving ? 'Saving...' : 'Save Changes'}
            </button>

            <button
              type="button"
              onClick={() => setUnlocked(false)}
              aria-label="Lock admin panel"
              className="inline-flex items-center gap-1 rounded-lg border px-2.5 py-1.5 text-xs font-medium hover:bg-white/[0.05]"
              style={{
                borderColor: 'var(--border-color)',
                color: 'var(--text-secondary)',
              }}
            >
              <LogOut className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-5xl px-5 pt-6 sm:px-8">
        {saveMessage && (
          <div className="mb-5 flex items-center gap-2 rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-4 py-3 text-xs font-medium text-emerald-300">
            <CheckCircle2 className="h-4 w-4 shrink-0" />
            <span>{saveMessage}</span>
          </div>
        )}

        <div className="mb-6 flex flex-wrap gap-2">
          {tabs.map((tab) => {
            const active = activeTab === tab.id
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className="rounded-lg border px-3.5 py-2 text-xs font-medium transition-colors"
                style={{
                  backgroundColor: active
                    ? 'var(--accent-color)'
                    : 'var(--bg-surface)',
                  borderColor: active
                    ? 'var(--accent-color)'
                    : 'var(--border-color)',
                  color: active ? '#020617' : 'var(--text-secondary)',
                }}
              >
                {tab.label}
              </button>
            )
          })}
        </div>

        <div
          className="rounded-xl border p-6"
          style={{
            backgroundColor: 'var(--bg-surface)',
            borderColor: 'var(--border-color)',
          }}
        >
          {activeTab === 'profile' && (
            <div className="space-y-5">
              <h2
                className="text-base font-semibold"
                style={{ color: 'var(--text-primary)' }}
              >
                Hero &amp; About Me
              </h2>

              <div className="grid gap-4 sm:grid-cols-2">
                <Field
                  label="Full Name"
                  value={draft.hero.name}
                  onChange={(v) =>
                    setDraft({ ...draft, hero: { ...draft.hero, name: v } })
                  }
                />
                <Field
                  label="Degree & Branch"
                  value={draft.hero.degreeBranch}
                  onChange={(v) =>
                    setDraft({
                      ...draft,
                      hero: { ...draft.hero, degreeBranch: v },
                    })
                  }
                />
              </div>

              <TextAreaField
                label="Short Introduction (Hero)"
                value={draft.hero.intro}
                rows={3}
                onChange={(v) =>
                  setDraft({ ...draft, hero: { ...draft.hero, intro: v } })
                }
              />

              <div className="grid gap-4 sm:grid-cols-2">
                <Field
                  label="Career Interests (comma-separated)"
                  value={draft.hero.careerInterests.join(', ')}
                  onChange={(v) =>
                    setDraft({
                      ...draft,
                      hero: {
                        ...draft.hero,
                        careerInterests: v
                          .split(',')
                          .map((s) => s.trim())
                          .filter(Boolean),
                      },
                    })
                  }
                />
                <Field
                  label="Resume Path or URL"
                  value={
                    draft.hero.resumeUrl.startsWith('data:application/pdf')
                      ? 'Uploaded PDF attached'
                      : draft.hero.resumeUrl
                  }
                  onChange={(v) =>
                    setDraft({
                      ...draft,
                      hero: { ...draft.hero, resumeUrl: v },
                    })
                  }
                />
              </div>

              <div
                className="flex flex-wrap items-center justify-between gap-3 rounded-lg border p-3.5"
                style={{
                  backgroundColor: 'var(--bg-page)',
                  borderColor: 'var(--border-color)',
                }}
              >
                <div className="flex flex-wrap items-center gap-2.5">
                  <label
                    className="cursor-pointer rounded-lg border px-3 py-1.5 text-xs font-medium hover:bg-white/[0.05]"
                    style={{
                      backgroundColor: 'var(--bg-surface)',
                      borderColor: 'var(--border-color)',
                      color: 'var(--text-primary)',
                    }}
                  >
                    Upload Resume (PDF)
                    <input
                      type="file"
                      accept=".pdf,application/pdf"
                      className="hidden"
                      onChange={(e) => {
                        const file = e.target.files?.[0]
                        if (!file) return
                        const reader = new FileReader()
                        reader.onload = () => {
                          if (typeof reader.result === 'string') {
                            setDraft({
                              ...draft,
                              hero: {
                                ...draft.hero,
                                resumeUrl: reader.result,
                              },
                            })
                          }
                        }
                        reader.readAsDataURL(file)
                      }}
                    />
                  </label>
                  {draft.hero.resumeUrl.startsWith('data:application/pdf') && (
                    <button
                      type="button"
                      onClick={() =>
                        setDraft({
                          ...draft,
                          hero: { ...draft.hero, resumeUrl: '/resume.pdf' },
                        })
                      }
                      className="rounded-lg border px-3 py-1.5 text-xs font-medium text-red-400 hover:bg-red-500/10"
                      style={{ borderColor: 'var(--border-color)' }}
                    >
                      Remove Uploaded PDF
                    </button>
                  )}
                </div>
                <span
                  className="font-mono text-xs"
                  style={{ color: 'var(--text-secondary)' }}
                >
                  {draft.hero.resumeUrl.startsWith('data:application/pdf')
                    ? 'PDF ready to download'
                    : 'Or place file at public/resume.pdf'}
                </span>
              </div>

              <div
                className="rounded-lg border p-4"
                style={{
                  backgroundColor: 'var(--bg-page)',
                  borderColor: 'var(--border-color)',
                }}
              >
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex-1">
                    <Field
                      label="Profile Picture URL or Path (optional, e.g. /profile.jpg)"
                      value={draft.hero.avatarUrl ?? ''}
                      onChange={(v) =>
                        setDraft({
                          ...draft,
                          hero: { ...draft.hero, avatarUrl: v },
                        })
                      }
                    />
                    <div className="mt-2.5 flex flex-wrap items-center gap-2">
                      <label
                        className="cursor-pointer rounded-lg border px-3 py-1.5 text-xs font-medium hover:bg-white/[0.05]"
                        style={{
                          backgroundColor: 'var(--bg-surface)',
                          borderColor: 'var(--border-color)',
                          color: 'var(--text-primary)',
                        }}
                      >
                        Upload Photo from Device
                        <input
                          type="file"
                          accept="image/*"
                          className="hidden"
                          onChange={(e) => {
                            const file = e.target.files?.[0]
                            if (!file) return
                            const reader = new FileReader()
                            reader.onload = () => {
                              if (typeof reader.result !== 'string') return
                              const img = new Image()
                              img.onload = () => {
                                const maxDim = 600
                                const scale = Math.min(
                                  1,
                                  maxDim / Math.max(img.width, img.height),
                                )
                                const canvas = document.createElement('canvas')
                                canvas.width = Math.round(img.width * scale)
                                canvas.height = Math.round(img.height * scale)
                                const ctx = canvas.getContext('2d')
                                if (ctx) {
                                  ctx.drawImage(
                                    img,
                                    0,
                                    0,
                                    canvas.width,
                                    canvas.height,
                                  )
                                  const compressed = canvas.toDataURL(
                                    'image/jpeg',
                                    0.85,
                                  )
                                  setDraft({
                                    ...draft,
                                    hero: {
                                      ...draft.hero,
                                      avatarUrl: compressed,
                                    },
                                  })
                                } else {
                                  setDraft({
                                    ...draft,
                                    hero: {
                                      ...draft.hero,
                                      avatarUrl: reader.result as string,
                                    },
                                  })
                                }
                              }
                              img.src = reader.result
                            }
                            reader.readAsDataURL(file)
                          }}
                        />
                      </label>

                      {draft.hero.avatarUrl && (
                        <button
                          type="button"
                          onClick={() =>
                            setDraft({
                              ...draft,
                              hero: { ...draft.hero, avatarUrl: '' },
                            })
                          }
                          className="rounded-lg border px-3 py-1.5 text-xs font-medium text-red-400 hover:bg-red-500/10"
                          style={{ borderColor: 'var(--border-color)' }}
                        >
                          Remove Photo
                        </button>
                      )}
                    </div>
                  </div>

                  {draft.hero.avatarUrl && (
                    <img
                      src={draft.hero.avatarUrl}
                      alt="Profile preview"
                      className="h-20 w-20 shrink-0 rounded-xl border object-cover"
                      style={{ borderColor: 'var(--border-color)' }}
                    />
                  )}
                </div>
              </div>

              <TextAreaField
                label="About Me Paragraphs (separate paragraphs with a blank line)"
                value={draft.about.paragraphs.join('\n\n')}
                rows={5}
                onChange={(v) =>
                  setDraft({
                    ...draft,
                    about: {
                      paragraphs: v
                        .split(/\n\s*\n/)
                        .map((p) => p.trim())
                        .filter(Boolean),
                    },
                  })
                }
              />
            </div>
          )}

          {activeTab === 'education-skills' && (
            <div className="space-y-8">
              <div className="space-y-4">
                <h2
                  className="text-base font-semibold"
                  style={{ color: 'var(--text-primary)' }}
                >
                  Education
                </h2>
                <div className="grid gap-4 sm:grid-cols-2">
                  <Field
                    label="College / University"
                    value={draft.education.college}
                    onChange={(v) =>
                      setDraft({
                        ...draft,
                        education: { ...draft.education, college: v },
                      })
                    }
                  />
                  <Field
                    label="Degree"
                    value={draft.education.degree}
                    onChange={(v) =>
                      setDraft({
                        ...draft,
                        education: { ...draft.education, degree: v },
                      })
                    }
                  />
                  <Field
                    label="Branch"
                    value={draft.education.branch}
                    onChange={(v) =>
                      setDraft({
                        ...draft,
                        education: { ...draft.education, branch: v },
                      })
                    }
                  />
                  <Field
                    label="Academic Duration"
                    value={draft.education.duration}
                    onChange={(v) =>
                      setDraft({
                        ...draft,
                        education: { ...draft.education, duration: v },
                      })
                    }
                  />
                  <Field
                    label="CGPA (leave blank to hide)"
                    value={draft.education.cgpa ?? ''}
                    onChange={(v) =>
                      setDraft({
                        ...draft,
                        education: { ...draft.education, cgpa: v },
                      })
                    }
                  />
                </div>
              </div>

              <div
                className="space-y-4 border-t pt-6"
                style={{ borderColor: 'var(--border-color)' }}
              >
                <div className="flex items-center justify-between">
                  <h2
                    className="text-base font-semibold"
                    style={{ color: 'var(--text-primary)' }}
                  >
                    Technical Skills
                  </h2>
                  <button
                    type="button"
                    onClick={() =>
                      setDraft({
                        ...draft,
                        skills: [
                          ...draft.skills,
                          {
                            id: `cat-${Date.now()}`,
                            category: 'New Category',
                            items: [],
                          },
                        ],
                      })
                    }
                    className="inline-flex items-center gap-1 rounded-lg border px-3 py-1.5 text-xs font-medium hover:bg-white/[0.05]"
                    style={{
                      borderColor: 'var(--border-color)',
                      color: 'var(--text-primary)',
                    }}
                  >
                    <Plus className="h-3.5 w-3.5" />
                    Add Category
                  </button>
                </div>

                <div className="space-y-4">
                  {draft.skills.map((cat, idx) => (
                    <div
                      key={cat.id}
                      className="rounded-lg border p-4"
                      style={{ borderColor: 'var(--border-color)' }}
                    >
                      <div className="flex items-end gap-3">
                        <div className="flex-1">
                          <Field
                            label="Category Name"
                            value={cat.category}
                            onChange={(v) => {
                              const next = [...draft.skills]
                              next[idx] = { ...cat, category: v }
                              setDraft({ ...draft, skills: next })
                            }}
                          />
                        </div>
                        <button
                          type="button"
                          onClick={() =>
                            setDraft({
                              ...draft,
                              skills: draft.skills.filter((_, i) => i !== idx),
                            })
                          }
                          aria-label="Remove category"
                          className="rounded-lg border p-2 text-red-400 hover:bg-red-500/10"
                          style={{ borderColor: 'var(--border-color)' }}
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>

                      <div className="mt-3">
                        <Field
                          label="Skills (comma-separated)"
                          value={cat.items.join(', ')}
                          onChange={(v) => {
                            const next = [...draft.skills]
                            next[idx] = {
                              ...cat,
                              items: v
                                .split(',')
                                .map((s) => s.trim())
                                .filter(Boolean),
                            }
                            setDraft({ ...draft, skills: next })
                          }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'projects' && (
            <div className="space-y-5">
              <div className="flex items-center justify-between">
                <h2
                  className="text-base font-semibold"
                  style={{ color: 'var(--text-primary)' }}
                >
                  Projects
                </h2>
                <button
                  type="button"
                  onClick={() =>
                    setDraft({
                      ...draft,
                      projects: [
                        ...draft.projects,
                        {
                          id: `proj-${Date.now()}`,
                          name: '',
                          description: '',
                          technologies: [],
                          githubUrl: '',
                          liveUrl: '',
                          imageUrl: '',
                        },
                      ],
                    })
                  }
                  className="inline-flex items-center gap-1 rounded-lg border px-3 py-1.5 text-xs font-medium hover:bg-white/[0.05]"
                  style={{
                    borderColor: 'var(--border-color)',
                    color: 'var(--text-primary)',
                  }}
                >
                  <Plus className="h-3.5 w-3.5" />
                  Add Project
                </button>
              </div>

              {draft.projects.map((proj, idx) => (
                <div
                  key={proj.id}
                  className="space-y-4 rounded-lg border p-4"
                  style={{ borderColor: 'var(--border-color)' }}
                >
                  <div className="flex items-center justify-between">
                    <span
                      className="text-xs font-semibold uppercase tracking-wider"
                      style={{ color: 'var(--text-secondary)' }}
                    >
                      Project #{idx + 1}
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        setDraft({
                          ...draft,
                          projects: draft.projects.filter((_, i) => i !== idx),
                        })
                      }
                      className="inline-flex items-center gap-1 text-xs font-medium text-red-400 hover:underline"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                      Remove
                    </button>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <Field
                      label="Project Name"
                      value={proj.name}
                      onChange={(v) => {
                        const next = [...draft.projects]
                        next[idx] = { ...proj, name: v }
                        setDraft({ ...draft, projects: next })
                      }}
                    />
                    <Field
                      label="Technologies (comma-separated)"
                      value={proj.technologies.join(', ')}
                      onChange={(v) => {
                        const next = [...draft.projects]
                        next[idx] = {
                          ...proj,
                          technologies: v
                            .split(',')
                            .map((s) => s.trim())
                            .filter(Boolean),
                        }
                        setDraft({ ...draft, projects: next })
                      }}
                    />
                  </div>

                  <TextAreaField
                    label="Description"
                    value={proj.description}
                    rows={3}
                    onChange={(v) => {
                      const next = [...draft.projects]
                      next[idx] = { ...proj, description: v }
                      setDraft({ ...draft, projects: next })
                    }}
                  />

                  <div className="grid gap-4 sm:grid-cols-3">
                    <Field
                      label="GitHub URL"
                      value={proj.githubUrl ?? ''}
                      onChange={(v) => {
                        const next = [...draft.projects]
                        next[idx] = { ...proj, githubUrl: v }
                        setDraft({ ...draft, projects: next })
                      }}
                    />
                    <Field
                      label="Live Demo URL (optional)"
                      value={proj.liveUrl ?? ''}
                      onChange={(v) => {
                        const next = [...draft.projects]
                        next[idx] = { ...proj, liveUrl: v }
                        setDraft({ ...draft, projects: next })
                      }}
                    />
                    <Field
                      label="Screenshot URL (optional)"
                      value={proj.imageUrl ?? ''}
                      onChange={(v) => {
                        const next = [...draft.projects]
                        next[idx] = { ...proj, imageUrl: v }
                        setDraft({ ...draft, projects: next })
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'certs-achievements' && (
            <div className="space-y-8">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h2
                    className="text-base font-semibold"
                    style={{ color: 'var(--text-primary)' }}
                  >
                    Certifications
                  </h2>
                  <button
                    type="button"
                    onClick={() =>
                      setDraft({
                        ...draft,
                        certifications: [
                          ...draft.certifications,
                          {
                            id: `cert-${Date.now()}`,
                            title: '',
                            issuer: '',
                            year: '',
                            credentialUrl: '',
                          },
                        ],
                      })
                    }
                    className="inline-flex items-center gap-1 rounded-lg border px-3 py-1.5 text-xs font-medium hover:bg-white/[0.05]"
                    style={{
                      borderColor: 'var(--border-color)',
                      color: 'var(--text-primary)',
                    }}
                  >
                    <Plus className="h-3.5 w-3.5" />
                    Add Certification
                  </button>
                </div>

                {draft.certifications.map((cert, idx) => (
                  <div
                    key={cert.id}
                    className="space-y-3 rounded-lg border p-4"
                    style={{ borderColor: 'var(--border-color)' }}
                  >
                    <div className="grid gap-3 sm:grid-cols-2">
                      <Field
                        label="Certificate Title"
                        value={cert.title}
                        onChange={(v) => {
                          const next = [...draft.certifications]
                          next[idx] = { ...cert, title: v }
                          setDraft({ ...draft, certifications: next })
                        }}
                      />
                      <Field
                        label="Issuer"
                        value={cert.issuer ?? ''}
                        onChange={(v) => {
                          const next = [...draft.certifications]
                          next[idx] = { ...cert, issuer: v }
                          setDraft({ ...draft, certifications: next })
                        }}
                      />
                      <Field
                        label="Year (optional)"
                        value={cert.year ?? ''}
                        onChange={(v) => {
                          const next = [...draft.certifications]
                          next[idx] = { ...cert, year: v }
                          setDraft({ ...draft, certifications: next })
                        }}
                      />
                      <div className="flex items-end gap-2">
                        <div className="flex-1">
                          <Field
                            label="Credential URL (optional)"
                            value={cert.credentialUrl ?? ''}
                            onChange={(v) => {
                              const next = [...draft.certifications]
                              next[idx] = { ...cert, credentialUrl: v }
                              setDraft({ ...draft, certifications: next })
                            }}
                          />
                        </div>
                        <button
                          type="button"
                          onClick={() =>
                            setDraft({
                              ...draft,
                              certifications: draft.certifications.filter(
                                (_, i) => i !== idx,
                              ),
                            })
                          }
                          aria-label="Remove certification"
                          className="rounded-lg border p-2 text-red-400 hover:bg-red-500/10"
                          style={{ borderColor: 'var(--border-color)' }}
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </div>

                    <div
                      className="flex flex-wrap items-center justify-between gap-3 rounded-lg border p-3"
                      style={{
                        backgroundColor: 'var(--bg-page)',
                        borderColor: 'var(--border-color)',
                      }}
                    >
                      <div className="flex flex-wrap items-center gap-2.5">
                        <label
                          className="cursor-pointer rounded-lg border px-3 py-1.5 text-xs font-medium hover:bg-white/[0.05]"
                          style={{
                            backgroundColor: 'var(--bg-surface)',
                            borderColor: 'var(--border-color)',
                            color: 'var(--text-primary)',
                          }}
                        >
                          Upload Certificate (Image or PDF)
                          <input
                            type="file"
                            accept="image/*,.pdf,application/pdf"
                            className="hidden"
                            onChange={(e) => {
                              const file = e.target.files?.[0]
                              if (!file) return
                              const reader = new FileReader()
                              reader.onload = () => {
                                if (typeof reader.result === 'string') {
                                  const next = [...draft.certifications]
                                  next[idx] = {
                                    ...cert,
                                    certificateFileUrl: reader.result,
                                    certificateFileName: file.name,
                                  }
                                  setDraft({ ...draft, certifications: next })
                                }
                              }
                              reader.readAsDataURL(file)
                            }}
                          />
                        </label>

                        {cert.certificateFileUrl && (
                          <button
                            type="button"
                            onClick={() => {
                              const next = [...draft.certifications]
                              next[idx] = {
                                ...cert,
                                certificateFileUrl: '',
                                certificateFileName: '',
                              }
                              setDraft({ ...draft, certifications: next })
                            }}
                            className="rounded-lg border px-3 py-1.5 text-xs font-medium text-red-400 hover:bg-red-500/10"
                            style={{ borderColor: 'var(--border-color)' }}
                          >
                            Remove File
                          </button>
                        )}
                      </div>

                      {cert.certificateFileUrl && (
                        <span
                          className="font-mono text-xs"
                          style={{ color: 'var(--text-secondary)' }}
                        >
                          Attached: {cert.certificateFileName || 'Certificate file'}
                        </span>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              <div
                className="space-y-4 border-t pt-6"
                style={{ borderColor: 'var(--border-color)' }}
              >
                <div className="flex items-center justify-between">
                  <div>
                    <h2
                      className="text-base font-semibold"
                      style={{ color: 'var(--text-primary)' }}
                    >
                      Achievements
                    </h2>
                    <p
                      className="text-xs"
                      style={{ color: 'var(--text-secondary)' }}
                    >
                      This section stays hidden on your portfolio while empty.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      setDraft({
                        ...draft,
                        achievements: [
                          ...draft.achievements,
                          {
                            id: `ach-${Date.now()}`,
                            title: '',
                            description: '',
                            year: '',
                          },
                        ],
                      })
                    }
                    className="inline-flex items-center gap-1 rounded-lg border px-3 py-1.5 text-xs font-medium hover:bg-white/[0.05]"
                    style={{
                      borderColor: 'var(--border-color)',
                      color: 'var(--text-primary)',
                    }}
                  >
                    <Plus className="h-3.5 w-3.5" />
                    Add Achievement
                  </button>
                </div>

                {draft.achievements.map((ach, idx) => (
                  <div
                    key={ach.id}
                    className="space-y-3 rounded-lg border p-4"
                    style={{ borderColor: 'var(--border-color)' }}
                  >
                    <div className="flex items-end gap-3">
                      <div className="flex-1">
                        <Field
                          label="Achievement Title"
                          value={ach.title}
                          onChange={(v) => {
                            const next = [...draft.achievements]
                            next[idx] = { ...ach, title: v }
                            setDraft({ ...draft, achievements: next })
                          }}
                        />
                      </div>
                      <div className="w-28">
                        <Field
                          label="Year"
                          value={ach.year ?? ''}
                          onChange={(v) => {
                            const next = [...draft.achievements]
                            next[idx] = { ...ach, year: v }
                            setDraft({ ...draft, achievements: next })
                          }}
                        />
                      </div>
                      <button
                        type="button"
                        onClick={() =>
                          setDraft({
                            ...draft,
                            achievements: draft.achievements.filter(
                              (_, i) => i !== idx,
                            ),
                          })
                        }
                        aria-label="Remove achievement"
                        className="rounded-lg border p-2 text-red-400 hover:bg-red-500/10"
                        style={{ borderColor: 'var(--border-color)' }}
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                    <Field
                      label="Description (optional)"
                      value={ach.description ?? ''}
                      onChange={(v) => {
                        const next = [...draft.achievements]
                        next[idx] = { ...ach, description: v }
                        setDraft({ ...draft, achievements: next })
                      }}
                    />
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'contact' && (
            <div className="space-y-4">
              <h2
                className="text-base font-semibold"
                style={{ color: 'var(--text-primary)' }}
              >
                Contact &amp; Social Links
              </h2>

              <div className="grid gap-4 sm:grid-cols-2">
                <Field
                  label="Email Address"
                  value={draft.contact.email}
                  onChange={(v) =>
                    setDraft({
                      ...draft,
                      contact: { ...draft.contact, email: v },
                    })
                  }
                />
                <Field
                  label="GitHub URL"
                  value={draft.contact.github ?? ''}
                  onChange={(v) =>
                    setDraft({
                      ...draft,
                      contact: { ...draft.contact, github: v },
                    })
                  }
                />
                <Field
                  label="LinkedIn URL"
                  value={draft.contact.linkedin ?? ''}
                  onChange={(v) =>
                    setDraft({
                      ...draft,
                      contact: { ...draft.contact, linkedin: v },
                    })
                  }
                />
                <Field
                  label="LeetCode URL"
                  value={draft.contact.leetcode ?? ''}
                  onChange={(v) =>
                    setDraft({
                      ...draft,
                      contact: { ...draft.contact, leetcode: v },
                    })
                  }
                />
              </div>
            </div>
          )}

          {activeTab === 'theme-security' && (
            <div className="space-y-8">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h2
                    className="text-base font-semibold"
                    style={{ color: 'var(--text-primary)' }}
                  >
                    Theme Colors
                  </h2>
                  <button
                    type="button"
                    onClick={() =>
                      setDraft({
                        ...draft,
                        theme: (defaultData as PortfolioData).theme,
                      })
                    }
                    className="text-xs font-medium hover:underline"
                    style={{ color: 'var(--accent-color)' }}
                  >
                    Reset Colors to Default
                  </button>
                </div>

                <div className="grid gap-4 sm:grid-cols-3">
                  <ColorField
                    label="Accent Color"
                    value={draft.theme.accent}
                    onChange={(v) =>
                      setDraft({
                        ...draft,
                        theme: { ...draft.theme, accent: v },
                      })
                    }
                  />
                  <ColorField
                    label="Page Background"
                    value={draft.theme.background}
                    onChange={(v) =>
                      setDraft({
                        ...draft,
                        theme: { ...draft.theme, background: v },
                      })
                    }
                  />
                  <ColorField
                    label="Card Surface"
                    value={draft.theme.surface}
                    onChange={(v) =>
                      setDraft({
                        ...draft,
                        theme: { ...draft.theme, surface: v },
                      })
                    }
                  />
                  <ColorField
                    label="Primary Text"
                    value={draft.theme.textPrimary}
                    onChange={(v) =>
                      setDraft({
                        ...draft,
                        theme: { ...draft.theme, textPrimary: v },
                      })
                    }
                  />
                  <ColorField
                    label="Secondary Text"
                    value={draft.theme.textSecondary}
                    onChange={(v) =>
                      setDraft({
                        ...draft,
                        theme: { ...draft.theme, textSecondary: v },
                      })
                    }
                  />
                  <ColorField
                    label="Border Color"
                    value={draft.theme.border}
                    onChange={(v) =>
                      setDraft({
                        ...draft,
                        theme: { ...draft.theme, border: v },
                      })
                    }
                  />
                </div>
              </div>

              <div
                className="space-y-4 border-t pt-6"
                style={{ borderColor: 'var(--border-color)' }}
              >
                <div className="flex items-center gap-2">
                  <KeyRound
                    className="h-4 w-4"
                    style={{ color: 'var(--accent-color)' }}
                  />
                  <h2
                    className="text-base font-semibold"
                    style={{ color: 'var(--text-primary)' }}
                  >
                    Admin Password
                  </h2>
                </div>

                <form
                  onSubmit={handleChangePassword}
                  className="grid max-w-xl gap-4 sm:grid-cols-2"
                >
                  <Field
                    label="New Password"
                    type="password"
                    value={newPassword}
                    onChange={setNewPassword}
                  />
                  <Field
                    label="Confirm New Password"
                    type="password"
                    value={confirmNewPassword}
                    onChange={setConfirmNewPassword}
                  />
                  <div className="sm:col-span-2">
                    <button
                      type="submit"
                      className="rounded-lg border px-4 py-2 text-xs font-medium hover:bg-white/[0.05]"
                      style={{
                        borderColor: 'var(--border-color)',
                        color: 'var(--text-primary)',
                      }}
                    >
                      Update Admin Password
                    </button>
                  </div>
                </form>

                {passwordStatus && (
                  <p
                    className="text-xs font-medium"
                    style={{ color: 'var(--text-secondary)' }}
                  >
                    {passwordStatus}
                  </p>
                )}

                {generatedHash && (
                  <div
                    className="rounded-lg border p-3"
                    style={{
                      backgroundColor: 'var(--bg-page)',
                      borderColor: 'var(--border-color)',
                    }}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className="font-mono text-xs"
                        style={{ color: 'var(--text-secondary)' }}
                      >
                        VITE_ADMIN_PASSWORD_HASH={generatedHash}
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          navigator.clipboard.writeText(
                            `VITE_ADMIN_PASSWORD_HASH=${generatedHash}`,
                          )
                        }
                        className="inline-flex items-center gap-1 rounded border px-2 py-1 text-xs font-medium"
                        style={{
                          borderColor: 'var(--border-color)',
                          color: 'var(--text-primary)',
                        }}
                      >
                        <Copy className="h-3 w-3" />
                        Copy
                      </button>
                    </div>
                  </div>
                )}

                <div
                  className="rounded-lg border p-3 text-xs"
                  style={{
                    backgroundColor: 'var(--bg-page)',
                    borderColor: 'var(--border-color)',
                    color: 'var(--text-secondary)',
                  }}
                >
                  Tip: To lock your admin password across all devices when
                  deployed on Vercel, set{' '}
                  <code className="font-mono">VITE_ADMIN_PASSWORD_HASH</code> in
                  your Vercel Environment Variables using the generated hash above
                  (or generate a SHA-256 hash of your password).
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

function Field({
  label,
  value,
  onChange,
  type = 'text',
}: {
  label: string
  value: string
  onChange: (value: string) => void
  type?: string
}) {
  return (
    <label className="block">
      <span
        className="block text-xs font-medium"
        style={{ color: 'var(--text-secondary)' }}
      >
        {label}
      </span>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="mt-1.5 w-full rounded-lg border px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-red-500/30"
        style={{
          backgroundColor: 'var(--bg-page)',
          borderColor: 'var(--border-color)',
          color: 'var(--text-primary)',
        }}
      />
    </label>
  )
}

function TextAreaField({
  label,
  value,
  rows,
  onChange,
}: {
  label: string
  value: string
  rows: number
  onChange: (value: string) => void
}) {
  return (
    <label className="block">
      <span
        className="block text-xs font-medium"
        style={{ color: 'var(--text-secondary)' }}
      >
        {label}
      </span>
      <textarea
        rows={rows}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="mt-1.5 w-full rounded-lg border px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-red-500/30"
        style={{
          backgroundColor: 'var(--bg-page)',
          borderColor: 'var(--border-color)',
          color: 'var(--text-primary)',
        }}
      />
    </label>
  )
}

function ColorField({
  label,
  value,
  onChange,
}: {
  label: string
  value: string
  onChange: (value: string) => void
}) {
  return (
    <label className="block">
      <span
        className="block text-xs font-medium"
        style={{ color: 'var(--text-secondary)' }}
      >
        {label}
      </span>
      <div className="mt-1.5 flex items-center gap-2">
        <input
          type="color"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="h-9 w-10 cursor-pointer rounded border bg-transparent p-0.5"
          style={{ borderColor: 'var(--border-color)' }}
        />
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="w-full rounded-lg border px-2.5 py-1.5 font-mono text-xs outline-none"
          style={{
            backgroundColor: 'var(--bg-page)',
            borderColor: 'var(--border-color)',
            color: 'var(--text-primary)',
          }}
        />
      </div>
    </label>
  )
}
