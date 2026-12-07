export interface SkillCategory {
  id: string
  category: string
  items: string[]
}

export interface ProjectItem {
  id: string
  name: string
  description: string
  technologies: string[]
  githubUrl?: string
  liveUrl?: string
  imageUrl?: string
}

export interface CertificationItem {
  id: string
  title: string
  issuer?: string
  year?: string
  credentialUrl?: string
  certificateFileUrl?: string
  certificateFileName?: string
}

export interface AchievementItem {
  id: string
  title: string
  description?: string
  year?: string
}

export interface EducationItem {
  college: string
  degree: string
  branch: string
  duration: string
  cgpa?: string
}

export interface SocialLinks {
  email: string
  github?: string
  linkedin?: string
  leetcode?: string
  other?: { label: string; url: string }[]
}

export interface ThemeConfig {
  background: string
  surface: string
  textPrimary: string
  textSecondary: string
  accent: string
  border: string
}

export interface PortfolioData {
  hero: {
    name: string
    alternateName?: string
    degreeBranch: string
    intro: string
    careerInterests: string[]
    resumeUrl: string
    avatarUrl?: string
  }
  about: {
    paragraphs: string[]
  }
  education: EducationItem
  skills: SkillCategory[]
  projects: ProjectItem[]
  certifications: CertificationItem[]
  achievements: AchievementItem[]
  contact: SocialLinks
  theme: ThemeConfig
}
