import React, { createContext, useContext, useEffect, useState } from 'react'
import defaultData from '../data/portfolioData.json'
import type { PortfolioData, ThemeConfig } from '../types/portfolio'

const STORAGE_KEY = 'mk_portfolio_data_v4'

interface SaveResult {
  savedToBrowser: boolean
  savedToFile: boolean
}

interface PortfolioContextValue {
  data: PortfolioData
  hasLocalOverrides: boolean
  savePortfolio: (nextData: PortfolioData) => Promise<SaveResult>
  resetToDefault: () => void
}

const PortfolioContext = createContext<PortfolioContextValue | null>(null)

function applyThemeToRoot(theme: ThemeConfig) {
  const root = document.documentElement
  root.style.setProperty('--bg-page', theme.background)
  root.style.setProperty('--bg-surface', theme.surface)
  root.style.setProperty('--text-primary', theme.textPrimary)
  root.style.setProperty('--text-secondary', theme.textSecondary)
  root.style.setProperty('--accent-color', theme.accent)
  root.style.setProperty('--border-color', theme.border)
}

function loadInitialData(): { data: PortfolioData; hasOverrides: boolean } {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (raw) {
      const parsed = JSON.parse(raw) as PortfolioData
      return { data: parsed, hasOverrides: true }
    }
  } catch {
    // Fall back to bundled JSON if localStorage is corrupted
  }
  return { data: defaultData as PortfolioData, hasOverrides: false }
}

export function PortfolioProvider({ children }: { children: React.ReactNode }) {
  const initial = loadInitialData()
  const [data, setData] = useState<PortfolioData>(initial.data)
  const [hasLocalOverrides, setHasLocalOverrides] = useState<boolean>(
    initial.hasOverrides,
  )

  useEffect(() => {
    applyThemeToRoot(data.theme)
  }, [data.theme])

  const savePortfolio = async (nextData: PortfolioData): Promise<SaveResult> => {
    setData(nextData)
    let savedToBrowser = false
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(nextData))
      setHasLocalOverrides(true)
      savedToBrowser = true
    } catch {
      savedToBrowser = false
    }

    let savedToFile = false
    if (import.meta.env.DEV) {
      try {
        const res = await fetch('/api/portfolio', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(nextData),
        })
        if (res.ok) {
          const body = (await res.json()) as { savedToFile?: boolean }
          savedToFile = Boolean(body.savedToFile)
        }
      } catch {
        savedToFile = false
      }
    }

    return { savedToBrowser, savedToFile }
  }

  const resetToDefault = () => {
    localStorage.removeItem(STORAGE_KEY)
    setData(defaultData as PortfolioData)
    setHasLocalOverrides(false)
  }

  return (
    <PortfolioContext.Provider
      value={{ data, hasLocalOverrides, savePortfolio, resetToDefault }}
    >
      {children}
    </PortfolioContext.Provider>
  )
}

export function usePortfolio() {
  const ctx = useContext(PortfolioContext)
  if (!ctx) {
    throw new Error('usePortfolio must be used inside PortfolioProvider')
  }
  return ctx
}
