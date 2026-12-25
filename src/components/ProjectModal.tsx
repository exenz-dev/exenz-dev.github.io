import { useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, CheckCircle2, Layers, X } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import type { ProjectItem } from '../data/projects';
import { GitHubIcon } from './BrandIcons';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  const { t } = useLanguage();
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!project) return;

    previousFocusRef.current = document.activeElement as HTMLElement | null;
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const focusTimer = window.setTimeout(() => {
      closeButtonRef.current?.focus();
    }, 30);

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
        return;
      }

      if (e.key === 'Tab' && dialogRef.current) {
        const focusable = dialogRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])'
        );
        if (focusable.length === 0) return;

        const first = focusable[0];
        const last = focusable[focusable.length - 1];

        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = originalOverflow;
      previousFocusRef.current?.focus();
    };
  }, [project, onClose]);

  const isPersonal = project?.origin === 'personal-wip';

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          key="project-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-md sm:p-6"
        >
          <motion.div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            aria-describedby="project-modal-desc"
            initial={{ opacity: 0, scale: 0.94, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ type: 'spring', stiffness: 360, damping: 30 }}
            onClick={(e) => e.stopPropagation()}
            className={`bento-glass-strong relative max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-3xl p-6 sm:p-8 ${
              isPersonal ? 'border-[var(--accent)]/45' : ''
            }`}
          >
            {/* Header badges & close button */}
            <div className="flex items-start justify-between gap-4">
              <div className="flex flex-wrap items-center gap-2">
                {isPersonal ? (
                  <span className="inline-flex items-center gap-2 rounded-full border border-[var(--status-active)]/35 bg-[var(--status-active-soft)] px-3 py-1 font-mono text-xs font-medium text-[var(--status-active)]">
                    <span className="relative flex h-2 w-2" aria-hidden="true">
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--status-active)] opacity-75" />
                      <span className="relative inline-flex h-2 w-2 rounded-full bg-[var(--status-active)]" />
                    </span>
                    {t(project.originBadge)}
                  </span>
                ) : (
                  <span className="inline-flex items-center rounded-full border border-[var(--border-strong)] bg-[var(--bg-chip)] px-3 py-1 font-mono text-xs font-medium text-[var(--text-secondary)]">
                    {t(project.originBadge)}
                  </span>
                )}

                <span className="inline-flex items-center gap-1 rounded-full border border-[var(--accent)]/25 bg-[var(--accent-soft)] px-3 py-1 font-mono text-xs font-medium text-[var(--accent)]">
                  <Layers className="h-3 w-3" aria-hidden="true" />
                  {t(project.categoryLabel)}
                </span>
              </div>

              <button
                ref={closeButtonRef}
                type="button"
                onClick={onClose}
                aria-label={t({ es: 'Cerrar detalle del proyecto', en: 'Close project details' })}
                className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-chip)] text-[var(--text-secondary)] transition-colors hover:border-[var(--border-hover)] hover:text-[var(--text-primary)]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Title & subtitle */}
            <h3
              id="project-modal-title"
              className="mt-5 text-2xl font-extrabold text-[var(--text-primary)] sm:text-3xl"
            >
              {t(project.title)}
            </h3>
            <p className="mt-1.5 text-sm font-medium text-[var(--accent)] sm:text-base">
              {t(project.subtitle)}
            </p>

            {/* Verified factual chips */}
            <div className="mt-5 flex flex-wrap gap-2">
              {project.facts.map((fact, idx) => (
                <span
                  key={idx}
                  className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-chip)] px-3 py-1.5 font-mono text-xs font-medium text-[var(--text-primary)]"
                >
                  {t(fact)}
                </span>
              ))}
            </div>

            {/* Full technical summary */}
            <div className="mt-6">
              <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                {t({ es: 'Resumen técnico', en: 'Technical overview' })}
              </h4>
              <p
                id="project-modal-desc"
                className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-[15px]"
              >
                {t(project.fullSummary)}
              </p>
            </div>

            {/* Key engineering highlights */}
            <div className="mt-6">
              <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                {t({ es: 'Puntos clave de ingeniería', en: 'Key engineering highlights' })}
              </h4>
              <ul className="mt-3 space-y-2.5" role="list">
                {project.highlights.map((highlight, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2.5 text-sm leading-relaxed text-[var(--text-primary)]"
                  >
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]"
                      aria-hidden="true"
                    />
                    <span>{t(highlight)}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Complete tech stack */}
            <div className="mt-6">
              <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                {t({ es: 'Tecnologías utilizadas', en: 'Technologies used' })}
              </h4>
              <div className="mt-2.5 flex flex-wrap gap-1.5">
                {project.tech.map((tech, idx) => {
                  const label = typeof tech === 'string' ? tech : t(tech);
                  return (
                    <span
                      key={idx}
                      className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-chip)] px-2.5 py-1 font-mono text-xs text-[var(--text-primary)]"
                    >
                      {label}
                    </span>
                  );
                })}
              </div>
            </div>

            {/* Repository actions */}
            <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-subtle)] pt-5">
              <div className="flex flex-wrap gap-2.5">
                {project.repos.map((repo) => (
                  <a
                    key={repo.url}
                    href={repo.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl bg-[var(--accent)] px-4 py-2.5 text-sm font-semibold text-[var(--accent-foreground)] transition-colors hover:bg-[var(--accent-hover)]"
                  >
                    <GitHubIcon className="h-4 w-4" />
                    <span>{t(repo.label)}</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                ))}
              </div>

              <button
                type="button"
                onClick={onClose}
                className="cursor-pointer rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-chip)] px-4 py-2.5 text-sm font-medium text-[var(--text-secondary)] transition-colors hover:border-[var(--border-hover)] hover:text-[var(--text-primary)]"
              >
                {t({ es: 'Cerrar', en: 'Close' })}
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
