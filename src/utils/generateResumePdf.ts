import { jsPDF } from 'jspdf'
import type { PortfolioData } from '../types/portfolio'

export function generateResumePdf(data: PortfolioData): void {
  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4',
  })

  const pageWidth = doc.internal.pageSize.getWidth()
  const margin = 16
  const contentWidth = pageWidth - margin * 2
  let y = 18

  const ensureSpace = (neededMm: number) => {
    if (y + neededMm > 280) {
      doc.addPage()
      y = 18
    }
  }

  const addSectionHeader = (title: string) => {
    ensureSpace(14)
    y += 4
    doc.setFont('helvetica', 'bold')
    doc.setFontSize(10.5)
    doc.setTextColor(15, 23, 42)
    doc.text(title.toUpperCase(), margin, y)
    y += 2
    doc.setDrawColor(203, 213, 225)
    doc.setLineWidth(0.35)
    doc.line(margin, y, pageWidth - margin, y)
    y += 5
  }

  // Header: Name
  doc.setFont('helvetica', 'bold')
  doc.setFontSize(19)
  doc.setTextColor(15, 23, 42)
  doc.text(data.hero.name, margin, y)
  y += 6

  // Degree & Branch
  doc.setFont('helvetica', 'normal')
  doc.setFontSize(10.5)
  doc.setTextColor(51, 65, 85)
  doc.text(data.hero.degreeBranch, margin, y)
  y += 5

  // Contact links line
  const contactParts: string[] = []
  if (data.contact.email) contactParts.push(data.contact.email)
  if (data.contact.linkedin) {
    contactParts.push(
      data.contact.linkedin.replace(/^https?:\/\/(www\.)?/, ''),
    )
  }
  if (data.contact.github) {
    contactParts.push(data.contact.github.replace(/^https?:\/\/(www\.)?/, ''))
  }
  if (data.contact.leetcode) {
    contactParts.push(
      data.contact.leetcode.replace(/^https?:\/\/(www\.)?/, ''),
    )
  }

  if (contactParts.length > 0) {
    doc.setFontSize(8.5)
    doc.setTextColor(71, 85, 105)
    const contactLines = doc.splitTextToSize(
      contactParts.join('  |  '),
      contentWidth,
    ) as string[]
    doc.text(contactLines, margin, y)
    y += contactLines.length * 4
  }

  // Career Interests
  if (data.hero.careerInterests.length > 0) {
    doc.setFontSize(8.5)
    doc.setTextColor(71, 85, 105)
    const interestsLine = `Interests: ${data.hero.careerInterests.join(', ')}`
    doc.text(interestsLine, margin, y)
    y += 4
  }

  // Summary / About
  const summaryText =
    data.about.paragraphs.filter((p) => p.trim()).join(' ') || data.hero.intro
  if (summaryText) {
    addSectionHeader('Summary')
    doc.setFont('helvetica', 'normal')
    doc.setFontSize(9.5)
    doc.setTextColor(30, 41, 59)
    const lines = doc.splitTextToSize(summaryText, contentWidth) as string[]
    ensureSpace(lines.length * 4.4)
    doc.text(lines, margin, y)
    y += lines.length * 4.4 + 1
  }

  // Education
  if (data.education.college.trim()) {
    addSectionHeader('Education')
    ensureSpace(12)
    doc.setFont('helvetica', 'bold')
    doc.setFontSize(10)
    doc.setTextColor(15, 23, 42)
    doc.text(data.education.college, margin, y)

    if (data.education.duration) {
      doc.setFont('helvetica', 'normal')
      doc.setFontSize(9.5)
      doc.setTextColor(71, 85, 105)
      doc.text(data.education.duration, pageWidth - margin, y, {
        align: 'right',
      })
    }
    y += 4.5

    doc.setFont('helvetica', 'normal')
    doc.setFontSize(9.5)
    doc.setTextColor(51, 65, 85)
    const degreeLine = [data.education.degree, data.education.branch]
      .filter(Boolean)
      .join(' in ')
    doc.text(degreeLine, margin, y)

    if (data.education.cgpa && data.education.cgpa.trim()) {
      doc.setFont('helvetica', 'bold')
      doc.text(`CGPA: ${data.education.cgpa}`, pageWidth - margin, y, {
        align: 'right',
      })
    }
    y += 5
  }

  // Technical Skills
  const nonEmptySkills = data.skills.filter(
    (cat) => cat.items.filter((i) => i.trim()).length > 0,
  )
  if (nonEmptySkills.length > 0) {
    addSectionHeader('Technical Skills')
    for (const cat of nonEmptySkills) {
      const label = `${cat.category}: `
      const itemsText = cat.items.filter((i) => i.trim()).join(', ')
      const fullLines = doc.splitTextToSize(
        label + itemsText,
        contentWidth,
      ) as string[]
      ensureSpace(fullLines.length * 4.5)

      doc.setFont('helvetica', 'bold')
      doc.setFontSize(9.5)
      doc.setTextColor(15, 23, 42)
      doc.text(label, margin, y)

      const labelWidth = doc.getTextWidth(label)
      doc.setFont('helvetica', 'normal')
      doc.setTextColor(51, 65, 85)

      if (fullLines.length === 1) {
        doc.text(itemsText, margin + labelWidth, y)
        y += 4.8
      } else {
        const wrappedItems = doc.splitTextToSize(
          itemsText,
          contentWidth - labelWidth,
        ) as string[]
        doc.text(wrappedItems, margin + labelWidth, y)
        y += wrappedItems.length * 4.5 + 0.5
      }
    }
  }

  // Projects
  const validProjects = data.projects.filter((p) => p.name.trim())
  if (validProjects.length > 0) {
    addSectionHeader('Projects')
    for (const proj of validProjects) {
      ensureSpace(16)
      doc.setFont('helvetica', 'bold')
      doc.setFontSize(10)
      doc.setTextColor(15, 23, 42)
      doc.text(proj.name, margin, y)

      const techs = proj.technologies.filter((t) => t.trim())
      if (techs.length > 0) {
        doc.setFont('helvetica', 'italic')
        doc.setFontSize(8.5)
        doc.setTextColor(71, 85, 105)
        doc.text(techs.join(', '), pageWidth - margin, y, { align: 'right' })
      }
      y += 4.5

      if (proj.description.trim()) {
        doc.setFont('helvetica', 'normal')
        doc.setFontSize(9.5)
        doc.setTextColor(51, 65, 85)
        const descLines = doc.splitTextToSize(
          proj.description,
          contentWidth,
        ) as string[]
        ensureSpace(descLines.length * 4.3)
        doc.text(descLines, margin, y)
        y += descLines.length * 4.3
      }

      const links: string[] = []
      if (proj.githubUrl) links.push(`GitHub: ${proj.githubUrl}`)
      if (proj.liveUrl) links.push(`Live: ${proj.liveUrl}`)
      if (links.length > 0) {
        doc.setFont('helvetica', 'normal')
        doc.setFontSize(8.5)
        doc.setTextColor(37, 99, 235)
        const linkLines = doc.splitTextToSize(
          links.join('  |  '),
          contentWidth,
        ) as string[]
        ensureSpace(linkLines.length * 4)
        doc.text(linkLines, margin, y)
        y += linkLines.length * 4 + 1.5
      } else {
        y += 1.5
      }
    }
  }

  // Certifications
  const validCerts = data.certifications.filter((c) => c.title.trim())
  if (validCerts.length > 0) {
    addSectionHeader('Certifications')
    for (const cert of validCerts) {
      ensureSpace(6)
      const meta = [cert.issuer, cert.year].filter(Boolean).join(' · ')
      const line = meta ? `• ${cert.title} — ${meta}` : `• ${cert.title}`
      doc.setFont('helvetica', 'normal')
      doc.setFontSize(9.5)
      doc.setTextColor(30, 41, 59)
      doc.text(line, margin, y)
      y += 4.8
    }
  }

  // Achievements (only when provided)
  const validAchievements = data.achievements.filter((a) => a.title.trim())
  if (validAchievements.length > 0) {
    addSectionHeader('Achievements')
    for (const ach of validAchievements) {
      ensureSpace(7)
      const line = ach.year ? `• ${ach.title} (${ach.year})` : `• ${ach.title}`
      doc.setFont('helvetica', 'bold')
      doc.setFontSize(9.5)
      doc.setTextColor(15, 23, 42)
      doc.text(line, margin, y)
      y += 4.3

      if (ach.description?.trim()) {
        doc.setFont('helvetica', 'normal')
        doc.setFontSize(9)
        doc.setTextColor(51, 65, 85)
        const dLines = doc.splitTextToSize(
          ach.description,
          contentWidth - 4,
        ) as string[]
        doc.text(dLines, margin + 3, y)
        y += dLines.length * 4.2
      }
    }
  }

  const fileName = `${data.hero.name.trim().replace(/\s+/g, '_')}_Resume.pdf`
  doc.save(fileName)
}
