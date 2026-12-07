import { useEffect, useState } from 'react'
import { AboutSection } from './components/AboutSection'
import { AchievementsSection } from './components/AchievementsSection'
import { AdminPanel } from './components/AdminPanel'
import { CertificationsSection } from './components/CertificationsSection'
import { ContactSection } from './components/ContactSection'
import { EducationSection } from './components/EducationSection'
import { Footer } from './components/Footer'
import { Hero } from './components/Hero'
import { LightRays } from './components/LightRays'
import { Navbar } from './components/Navbar'
import { ProjectsSection } from './components/ProjectsSection'
import { SkillsSection } from './components/SkillsSection'
import { PortfolioProvider, usePortfolio } from './context/PortfolioContext'

function isAdminPath() {
  return (
    window.location.pathname === '/admin' ||
    window.location.hash === '#/admin' ||
    window.location.hash === '#admin'
  )
}

function PortfolioShell({ onOpenAdmin }: { onOpenAdmin: () => void }) {
  const { data } = usePortfolio()

  return (
    <div
      className="relative min-h-screen overflow-x-hidden"
      style={{ backgroundColor: 'var(--bg-page)' }}
    >
      <LightRays
        raysOrigin="top-center"
        raysColor={data.theme.accent}
        raysSpeed={1.5}
        lightSpread={1.2}
        rayLength={1.8}
        followMouse={true}
        mouseInfluence={0.3}
        noiseAmount={0.03}
        distortion={0.08}
      />

      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-3 z-20 rounded-[28px] border border-white/[0.04] sm:inset-5"
      />

      <Navbar />
      <main className="relative z-10">
        <Hero />
        <AboutSection />
        <EducationSection />
        <SkillsSection />
        <ProjectsSection />
        <CertificationsSection />
        <AchievementsSection />
        <ContactSection />
      </main>
      <Footer onOpenAdmin={onOpenAdmin} />
    </div>
  )
}

export function App() {
  const [showAdmin, setShowAdmin] = useState<boolean>(isAdminPath)

  useEffect(() => {
    const onPopState = () => setShowAdmin(isAdminPath())
    window.addEventListener('popstate', onPopState)
    window.addEventListener('hashchange', onPopState)
    return () => {
      window.removeEventListener('popstate', onPopState)
      window.removeEventListener('hashchange', onPopState)
    }
  }, [])

  const openAdmin = () => {
    window.history.pushState({}, '', '/admin')
    setShowAdmin(true)
    window.scrollTo({ top: 0 })
  }

  const closeAdmin = () => {
    window.history.pushState({}, '', '/')
    setShowAdmin(false)
    window.scrollTo({ top: 0 })
  }

  return (
    <PortfolioProvider>
      {showAdmin ? (
        <AdminPanel onBack={closeAdmin} />
      ) : (
        <PortfolioShell onOpenAdmin={openAdmin} />
      )}
    </PortfolioProvider>
  )
}

export default App
