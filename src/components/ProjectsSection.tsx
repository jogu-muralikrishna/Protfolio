import { ArrowUpRight, FolderGit2 } from 'lucide-react'
import { usePortfolio } from '../context/PortfolioContext'
import { SectionWrapper } from './SectionWrapper'
import { GitHubIcon } from './SocialIcons'

export function ProjectsSection() {
  const { data } = usePortfolio()
  const projects = data.projects.filter((p) => p.name.trim().length > 0)

  if (projects.length === 0) return null

  return (
    <SectionWrapper id="projects" index="04" title="Projects">
      <div className="grid gap-6 md:grid-cols-2">
        {projects.map((project) => {
          const techs = project.technologies.filter((t) => t.trim().length > 0)
          return (
            <article
              key={project.id}
              className="flex flex-col justify-between overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] backdrop-blur-md transition-colors hover:border-white/20"
            >
              <div>
                {project.imageUrl && project.imageUrl.trim().length > 0 && (
                  <div className="aspect-video w-full overflow-hidden border-b border-white/10">
                    <img
                      src={project.imageUrl}
                      alt={`${project.name} screenshot`}
                      className="h-full w-full object-cover"
                      loading="lazy"
                    />
                  </div>
                )}

                <div className="p-6">
                  <div className="flex items-center gap-3">
                    <div
                      className="inline-flex rounded-lg border border-white/10 bg-white/5 p-2"
                      style={{ color: 'var(--accent-color)' }}
                    >
                      <FolderGit2 className="h-5 w-5" />
                    </div>
                    <h3 className="text-lg font-medium tracking-tight text-white/95">
                      {project.name}
                    </h3>
                  </div>

                  <p className="mt-3.5 text-sm font-light leading-relaxed text-white/60">
                    {project.description}
                  </p>

                  {techs.length > 0 && (
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {techs.map((tech) => (
                        <span
                          key={tech}
                          className="rounded border border-white/10 bg-white/5 px-2 py-0.5 font-mono text-xs text-white/75"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              {(project.githubUrl || project.liveUrl) && (
                <div className="flex flex-wrap items-center gap-4 border-t border-white/10 px-6 py-3.5">
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-white/80 transition-colors hover:text-white"
                    >
                      <GitHubIcon className="h-4 w-4" />
                      Source Code
                    </a>
                  )}

                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-sm font-medium transition-opacity hover:opacity-80"
                      style={{ color: 'var(--accent-color)' }}
                    >
                      Live Demo
                      <ArrowUpRight className="h-4 w-4" />
                    </a>
                  )}
                </div>
              )}
            </article>
          )
        })}
      </div>
    </SectionWrapper>
  )
}
