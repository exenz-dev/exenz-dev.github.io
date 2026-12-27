import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Eye, FolderGit2, Sparkles } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import {
  PROJECT_CATEGORIES,
  PROJECTS,
  type ProjectCategoryId,
  type ProjectItem,
} from '../data/projects';
import { BentoCard } from './BentoCard';
import { GitHubIcon } from './BrandIcons';
import { ProjectModal } from './ProjectModal';

export function Projects() {
  const { t } = useLanguage();
  const [selectedCategory, setSelectedCategory] = useState<ProjectCategoryId>('all');
  const [hasFiltered, setHasFiltered] = useState(false);
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);

  const handleSelectCategory = (categoryId: ProjectCategoryId) => {
    setHasFiltered(true);
    setSelectedCategory(categoryId);
  };

  const filteredProjects = useMemo(() => {
    if (selectedCategory === 'all') return PROJECTS;
    return PROJECTS.filter((p) => p.categoryId === selectedCategory);
  }, [selectedCategory]);

  const featuredProject = filteredProjects.find((p) => p.featured);
  const universityProjects = filteredProjects.filter((p) => !p.featured);

  return (
    <section
      id="proyectos"
      aria-labelledby="projects-heading"
      className="scroll-mt-24 py-12 sm:py-16"
    >
      {/* Section Header */}
      <div className="mb-7 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="font-mono text-xs font-medium uppercase tracking-widest text-[var(--accent)]">
            {t({ es: '02 // Repositorios públicos', en: '02 // Public repositories' })}
          </p>
          <h2
            id="projects-heading"
            className="mt-1.5 text-2xl font-bold text-[var(--text-primary)] sm:text-3xl"
          >
            {t({ es: 'Proyectos seleccionados', en: 'Selected projects' })}
          </h2>
        </div>

        <p className="max-w-lg text-sm text-[var(--text-secondary)]">
          {t({
            es: 'Proyecto personal actualmente en desarrollo destacado arriba, seguido de 7 proyectos universitarios en distintas áreas de la ingeniería del software.',
            en: 'Ongoing personal project featured at the top, followed by 7 university projects spanning multiple software engineering disciplines.',
          })}
        </p>
      </div>

      {/* Category Filter Bar */}
      <div
        role="tablist"
        aria-label={t({ es: 'Filtrar proyectos por categoría', en: 'Filter projects by category' })}
        className="mb-6 flex flex-wrap items-center gap-2"
      >
        {PROJECT_CATEGORIES.map((category) => {
          const isSelected = selectedCategory === category.id;
          return (
            <button
              key={category.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => handleSelectCategory(category.id)}
              className={`relative isolate cursor-pointer rounded-xl px-3.5 py-2 font-mono text-xs font-medium transition-colors ${
                isSelected
                  ? 'border border-transparent text-[var(--accent-foreground)]'
                  : 'border border-[var(--border-subtle)] bg-[var(--bg-chip)] text-[var(--text-secondary)] hover:border-[var(--border-hover)] hover:text-[var(--text-primary)]'
              }`}
            >
              {isSelected && (
                <motion.span
                  layoutId="projectFilterPill"
                  transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                  className="absolute inset-0 z-0 rounded-xl bg-[var(--accent)] shadow-md shadow-[var(--accent)]/25"
                />
              )}
              <span className="relative z-10">{t(category.label)}</span>
            </button>
          );
        })}
      </div>

      {/* Featured Personal In-Development Project (Full-Width Bento Showcase) */}
      <AnimatePresence mode="popLayout">
        {featuredProject && (
          <motion.div
            key={featuredProject.id}
            layout
            initial={{ opacity: 0, y: 18, scale: 0.98 }}
            animate={hasFiltered ? { opacity: 1, y: 0, scale: 1 } : undefined}
            whileInView={!hasFiltered ? { opacity: 1, y: 0, scale: 1 } : undefined}
            viewport={{ once: true, amount: 0.12 }}
            exit={{ opacity: 0, scale: 0.97 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="mb-5"
          >
            <BentoCard
              accentRim
              className="cursor-pointer"
              role="button"
              tabIndex={0}
              aria-label={`${t(featuredProject.title)} — ${t({ es: 'Abrir detalle', en: 'Open details' })}`}
              onClick={() => setActiveProject(featuredProject)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setActiveProject(featuredProject);
                }
              }}
            >
            <div className="relative p-6 sm:p-8">
              {/* Subtle top cobalt highlight bar */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-[var(--accent)] to-transparent opacity-70"
              />

              <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-center">
                {/* Main description column */}
                <div className="lg:col-span-8">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="inline-flex items-center gap-2 rounded-full border border-[var(--status-active)]/35 bg-[var(--status-active-soft)] px-3 py-1 font-mono text-xs font-semibold text-[var(--status-active)]">
                      <span className="relative flex h-2 w-2" aria-hidden="true">
                        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--status-active)] opacity-75" />
                        <span className="relative inline-flex h-2 w-2 rounded-full bg-[var(--status-active)]" />
                      </span>
                      {t(featuredProject.originBadge)}
                    </span>

                    <span className="inline-flex items-center gap-1 rounded-full border border-[var(--accent)]/30 bg-[var(--accent-soft)] px-3 py-1 font-mono text-xs font-medium text-[var(--accent)]">
                      <Sparkles className="h-3 w-3" aria-hidden="true" />
                      {t(featuredProject.categoryLabel)}
                    </span>
                  </div>

                  <h3 className="mt-4 text-2xl font-extrabold text-[var(--text-primary)] transition-colors group-hover:text-[var(--accent)] sm:text-3xl">
                    {t(featuredProject.title)}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-[var(--text-secondary)] sm:text-base">
                    {t(featuredProject.subtitle)}
                  </p>

                  <p className="mt-4 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {t(featuredProject.shortSummary)}
                  </p>

                  {/* Tech badges */}
                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {featuredProject.tech.map((tech, techIdx) => {
                      const label = typeof tech === 'string' ? tech : t(tech);
                      return (
                        <span
                          key={techIdx}
                          className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-chip)] px-2.5 py-1 font-mono text-[11px] font-medium text-[var(--text-primary)]"
                        >
                          {label}
                        </span>
                      );
                    })}
                  </div>
                </div>

                {/* Right metrics & actions column */}
                <div className="flex flex-col justify-between gap-4 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-chip)] p-5 lg:col-span-4">
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
                      {t({ es: 'Datos reales del repositorio', en: 'Verified repository facts' })}
                    </p>
                    <ul className="mt-3 space-y-2" role="list">
                      {featuredProject.facts.map((fact, idx) => (
                        <li
                          key={idx}
                          className="flex items-center gap-2 font-mono text-xs font-medium text-[var(--text-primary)]"
                        >
                          <span
                            aria-hidden="true"
                            className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]"
                          />
                          <span>{t(fact)}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex flex-wrap gap-2 border-t border-[var(--border-subtle)] pt-4">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setActiveProject(featuredProject);
                      }}
                      className="inline-flex flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-xl bg-[var(--accent)] px-3.5 py-2.5 text-xs font-semibold text-[var(--accent-foreground)] transition-colors hover:bg-[var(--accent-hover)]"
                    >
                      <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{t({ es: 'Ver detalle', en: 'View details' })}</span>
                    </button>

                    <a
                      href={featuredProject.repos[0].url}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3.5 py-2.5 text-xs font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--border-hover)] hover:text-[var(--accent)]"
                    >
                      <GitHubIcon className="h-3.5 w-3.5" />
                      <span>GitHub</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
            </BentoCard>
          </motion.div>
        )}
      </AnimatePresence>

      {/* University Projects Bento Grid */}
      {universityProjects.length > 0 && (
        <>
          {featuredProject && (
            <div className="mb-4 mt-7 flex items-center gap-2.5">
              <FolderGit2 className="h-4 w-4 text-[var(--text-muted)]" aria-hidden="true" />
              <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                {t({
                  es: `Proyectos universitarios (${universityProjects.length})`,
                  en: `University projects (${universityProjects.length})`,
                })}
              </h3>
              <div className="h-px flex-1 bg-[var(--border-subtle)]" aria-hidden="true" />
            </div>
          )}

          <motion.div
            layout
            className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3 lg:gap-5"
          >
            <AnimatePresence mode="popLayout">
              {universityProjects.map((project, index) => (
                <motion.div
                  key={project.id}
                  layout
                  initial={{ opacity: 0, y: 18, scale: 0.97 }}
                  animate={hasFiltered ? { opacity: 1, y: 0, scale: 1 } : undefined}
                  whileInView={!hasFiltered ? { opacity: 1, y: 0, scale: 1 } : undefined}
                  viewport={{ once: true, amount: 0.12 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{
                    duration: 0.32,
                    delay: Math.min(index * 0.04, 0.2),
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="h-full"
                >
                  <BentoCard
                    className="h-full cursor-pointer"
                    role="button"
                    tabIndex={0}
                    aria-label={`${t(project.title)} — ${t({ es: 'Abrir detalle', en: 'Open details' })}`}
                    onClick={() => setActiveProject(project)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setActiveProject(project);
                      }
                    }}
                  >
                  <article className="flex h-full flex-col justify-between p-6">
                    <div>
                      {/* Origin & category tags */}
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="inline-flex items-center rounded-full border border-[var(--border-strong)] bg-[var(--bg-chip)] px-2.5 py-0.5 font-mono text-[11px] font-medium text-[var(--text-secondary)]">
                          {t(project.originBadge)}
                        </span>
                        <span className="font-mono text-[11px] font-medium text-[var(--accent)]">
                          {t(project.categoryLabel)}
                        </span>
                      </div>

                      {/* Title & subtitle */}
                      <h4 className="mt-4 text-lg font-bold leading-snug text-[var(--text-primary)] transition-colors group-hover:text-[var(--accent)]">
                        {t(project.title)}
                      </h4>
                      <p className="mt-1 text-xs font-medium text-[var(--text-muted)]">
                        {t(project.subtitle)}
                      </p>

                      {/* Fact pills */}
                      <div className="mt-3 flex flex-wrap gap-1.5">
                        {project.facts.map((fact, idx) => (
                          <span
                            key={idx}
                            className="rounded-lg border border-[var(--accent)]/20 bg-[var(--accent-soft)] px-2 py-0.5 font-mono text-[11px] font-medium text-[var(--accent)]"
                          >
                            {t(fact)}
                          </span>
                        ))}
                      </div>

                      {/* Concise summary */}
                      <p className="mt-3.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                        {t(project.shortSummary)}
                      </p>
                    </div>

                    <div className="mt-5">
                      {/* Tech chips */}
                      <div className="flex flex-wrap gap-1.5">
                        {project.tech.slice(0, 5).map((tech, techIdx) => {
                          const label = typeof tech === 'string' ? tech : t(tech);
                          return (
                            <span
                              key={techIdx}
                              className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-chip)] px-2 py-0.5 font-mono text-[11px] text-[var(--text-secondary)]"
                            >
                              {label}
                            </span>
                          );
                        })}
                        {project.tech.length > 5 && (
                          <span className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-chip)] px-2 py-0.5 font-mono text-[11px] text-[var(--text-muted)]">
                            +{project.tech.length - 5}
                          </span>
                        )}
                      </div>

                      {/* Footer action row */}
                      <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border-subtle)] pt-4">
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            setActiveProject(project);
                          }}
                          className="inline-flex cursor-pointer items-center gap-1.5 font-mono text-xs font-medium text-[var(--accent)] transition-colors hover:text-[var(--accent-hover)]"
                        >
                          <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>{t({ es: 'Ver ficha', en: 'Details' })}</span>
                        </button>

                        <div className="flex flex-wrap items-center gap-2">
                          {project.repos.map((repo, idx) => (
                            <a
                              key={repo.url}
                              href={repo.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              onClick={(e) => e.stopPropagation()}
                              className="inline-flex items-center gap-1 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-chip)] px-2.5 py-1.5 font-mono text-[11px] font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--border-hover)] hover:text-[var(--accent)]"
                            >
                              <GitHubIcon className="h-3 w-3" />
                              <span>
                                {project.repos.length > 1
                                  ? `P${idx + 1}`
                                  : 'GitHub'}
                              </span>
                              <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                            </a>
                          ))}
                        </div>
                      </div>
                    </div>
                  </article>
                  </BentoCard>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </>
      )}

      {/* Accessible Project Detail Modal */}
      <ProjectModal project={activeProject} onClose={() => setActiveProject(null)} />
    </section>
  );
}
