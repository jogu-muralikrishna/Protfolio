import { motion } from 'framer-motion'
import React from 'react'

interface SectionWrapperProps {
  id: string
  index?: string
  title: string
  subtitle?: string
  children: React.ReactNode
}

export function SectionWrapper({
  id,
  index,
  title,
  subtitle,
  children,
}: SectionWrapperProps) {
  return (
    <motion.section
      id={id}
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
      className="mx-auto max-w-5xl border-t border-white/10 px-5 py-16 sm:px-8 sm:py-20"
    >
      <div className="mb-9">
        <div className="flex items-baseline gap-3">
          {index && (
            <span
              className="font-mono text-xs font-medium"
              style={{ color: 'var(--accent-color)' }}
            >
              {index}
            </span>
          )}
          <h2 className="text-xl font-medium tracking-tight text-white/95 sm:text-2xl">
            {title}
          </h2>
        </div>
        {subtitle && (
          <p className="mt-2 max-w-2xl text-sm font-light leading-relaxed text-white/55">
            {subtitle}
          </p>
        )}
      </div>
      {children}
    </motion.section>
  )
}
