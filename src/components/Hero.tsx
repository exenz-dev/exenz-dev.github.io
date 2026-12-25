import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowDownRight,
  Briefcase,
  Download,
  GraduationCap,
  Languages,
  Mail,
  MapPin,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { PROFILE } from '../data/profile';
import { BentoCard } from './BentoCard';
import { GitHubIcon, LinkedInIcon } from './BrandIcons';

export function Hero() {
  const { t } = useLanguage();
  const [photoFailed, setPhotoFailed] = useState(false);

  return (
    <section
      id="inicio"
      aria-labelledby="hero-heading"
      className="scroll-mt-24 pt-8 pb-10 sm:pt-12 sm:pb-14"
    >
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12 lg:gap-5">
        {/* Main Hero Bento Card */}
        <BentoCard
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-8"
        >
          <div className="flex h-full flex-col justify-between p-6 sm:p-8 lg:p-10">
            <div>
              {/* Live availability badge */}
              <div className="inline-flex items-center gap-2.5 rounded-2xl border border-[var(--status-active)]/30 bg-[var(--status-active-soft)] px-3.5 py-1.5 font-mono text-xs font-medium text-[var(--status-active)] sm:rounded-full">
                <span className="relative flex h-2 w-2 shrink-0" aria-hidden="true">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--status-active)] opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-[var(--status-active)]" />
                </span>
                <span className="leading-snug">{t(PROFILE.availabilityBadge)}</span>
              </div>

              {/* Name & Headline */}
              <h1
                id="hero-heading"
                className="mt-6 text-4xl font-extrabold leading-[1.06] text-[var(--text-primary)] sm:text-5xl lg:text-[3.35rem]"
              >
                {PROFILE.fullName}
              </h1>

              <p className="mt-4 text-base font-semibold text-[var(--accent)] sm:text-lg">
                {t(PROFILE.headline)}
              </p>

              <p className="mt-1 font-mono text-xs text-[var(--text-muted)] sm:text-sm">
                {t(PROFILE.universityShort)}
              </p>

              <p className="mt-5 max-w-2xl text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
                {t(PROFILE.heroIntro)}
              </p>

              {/* Primary CTA row */}
              <div className="mt-7 flex flex-wrap items-center gap-3">
                <motion.a
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  href={PROFILE.cvPath}
                  download={PROFILE.cvFileName}
                  className="inline-flex items-center gap-2 rounded-2xl bg-[var(--accent)] px-5 py-3 text-sm font-semibold text-[var(--accent-foreground)] shadow-lg shadow-[var(--accent)]/15 transition-colors hover:bg-[var(--accent-hover)]"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  <span>{t({ es: 'Descargar CV (PDF)', en: 'Download CV (PDF)' })}</span>
                </motion.a>

                <motion.a
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  href="#proyectos"
                  className="inline-flex items-center gap-2 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-chip)] px-5 py-3 text-sm font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--border-hover)] hover:bg-[var(--bg-chip-hover)]"
                >
                  <span>{t({ es: 'Explorar proyectos', en: 'Explore projects' })}</span>
                  <ArrowDownRight className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
                </motion.a>

                <motion.a
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  href="#contacto"
                  className="inline-flex items-center gap-2 rounded-2xl border border-transparent px-4 py-3 text-sm font-medium text-[var(--text-secondary)] transition-colors hover:border-[var(--border-subtle)] hover:bg-[var(--bg-chip)] hover:text-[var(--text-primary)]"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  <span>{t({ es: 'Contactar', en: 'Contact' })}</span>
                </motion.a>
              </div>
            </div>

            {/* Bottom factual metadata strip */}
            <div className="mt-8 grid grid-cols-1 gap-3 border-t border-[var(--border-subtle)] pt-5 sm:grid-cols-2">
              <div className="flex items-start gap-2.5">
                <Briefcase
                  className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]"
                  aria-hidden="true"
                />
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
                    {t({ es: 'Objetivo prácticas', en: 'Internship goal' })}
                  </p>
                  <p className="text-xs font-medium text-[var(--text-primary)] sm:text-sm">
                    {t(PROFILE.internshipModalityShort)}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <MapPin
                  className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]"
                  aria-hidden="true"
                />
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
                    {t({ es: 'Residencia', en: 'Residence' })}
                  </p>
                  <p className="text-xs font-medium text-[var(--text-primary)] sm:text-sm">
                    {t(PROFILE.location)}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </BentoCard>

        {/* Right Asymmetric Bento Column: Photo + Quick Academic/Social Module */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-4 lg:grid-cols-1 lg:gap-5">
          {/* Portrait Photo Card */}
          <BentoCard
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="relative flex h-full flex-col justify-between p-3.5">
              <div className="relative h-[340px] w-full overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-gradient-to-br from-[var(--bg-chip)] via-transparent to-[var(--accent-soft)] sm:h-[300px] lg:h-[315px]">
                {!photoFailed ? (
                  <>
                    <img
                      src={PROFILE.photoPath}
                      alt={t({
                        es: 'Foto profesional de Sergio Sampedro Guerrero',
                        en: 'Professional portrait of Sergio Sampedro Guerrero',
                      })}
                      onError={() => setPhotoFailed(true)}
                      className="h-full w-full origin-top -translate-x-[3.5%] scale-[1.22] object-cover object-top transition-transform duration-500 group-hover:scale-[1.26]"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/60 via-black/15 to-transparent"
                    />
                  </>
                ) : (
                  <div className="flex h-full flex-col items-center justify-center p-6 text-center">
                    <div className="flex h-24 w-24 items-center justify-center rounded-full border border-[var(--accent)]/40 bg-[var(--accent-soft)] font-display text-3xl font-extrabold tracking-tight text-[var(--accent)] shadow-inner">
                      {PROFILE.initials}
                    </div>
                    <p className="mt-4 font-display text-sm font-semibold text-[var(--text-primary)]">
                      {PROFILE.fullName}
                    </p>
                    <p className="mt-1 font-mono text-[11px] text-[var(--text-muted)]">
                      {t({ es: 'Ingeniería del Software · UCO', en: 'Software Engineering · UCO' })}
                    </p>
                  </div>
                )}

                {/* Subtle glass bottom caption overlay */}
                <div className="pointer-events-none absolute inset-x-3 bottom-3 flex items-center justify-between rounded-xl border border-white/15 bg-black/65 px-3 py-1.5 backdrop-blur-md">
                  <span className="font-mono text-[11px] font-medium text-zinc-100">
                    @exenz-dev
                  </span>
                  <span className="font-mono text-[11px] text-zinc-300">
                    EPSC · UCO
                  </span>
                </div>
              </div>
            </div>
          </BentoCard>

          {/* Compact Academic Snapshot + Direct Profiles Card */}
          <BentoCard
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="flex h-full flex-col justify-between gap-4 p-5">
              <div className="space-y-3">
                <div className="flex items-start gap-2.5">
                  <GraduationCap
                    className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
                      {t({ es: 'Estado académico', en: 'Academic status' })}
                    </p>
                    <p className="text-xs font-medium leading-snug text-[var(--text-primary)]">
                      {t(PROFILE.currentStatusShort)}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-2.5">
                  <Languages
                    className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
                      {t({ es: 'Idiomas', en: 'Languages' })}
                    </p>
                    <p className="text-xs font-medium leading-snug text-[var(--text-primary)]">
                      {t({
                        es: 'Español nativo · Inglés B2 (Trinity)',
                        en: 'Native Spanish · Official B2 English (Trinity)',
                      })}
                    </p>
                  </div>
                </div>
              </div>

              {/* Public profile pills */}
              <div className="flex flex-wrap gap-2 border-t border-[var(--border-subtle)] pt-3.5">
                <a
                  href={PROFILE.links.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-chip)] px-3 py-2 font-mono text-xs font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--border-hover)] hover:bg-[var(--bg-chip-hover)] hover:text-[var(--accent)]"
                >
                  <LinkedInIcon className="h-3.5 w-3.5" />
                  <span>LinkedIn</span>
                </a>
                <a
                  href={PROFILE.links.githubPersonal}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={t({
                    es: 'GitHub personal (exenz-dev)',
                    en: 'Personal GitHub (exenz-dev)',
                  })}
                  className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-chip)] px-3 py-2 font-mono text-xs font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--border-hover)] hover:bg-[var(--bg-chip-hover)] hover:text-[var(--accent)]"
                >
                  <GitHubIcon className="h-3.5 w-3.5" />
                  <span>exenz-dev</span>
                </a>
                <a
                  href={PROFILE.links.githubAcademic}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={t({
                    es: 'GitHub académico (i22sagus)',
                    en: 'Academic GitHub (i22sagus)',
                  })}
                  className="inline-flex w-full items-center justify-center gap-1.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-chip)] px-3 py-2 font-mono text-xs font-medium text-[var(--text-secondary)] transition-colors hover:border-[var(--border-hover)] hover:bg-[var(--bg-chip-hover)] hover:text-[var(--text-primary)]"
                >
                  <GitHubIcon className="h-3.5 w-3.5" />
                  <span>
                    {t({ es: 'GitHub académico · i22sagus', en: 'Academic GitHub · i22sagus' })}
                  </span>
                </a>
              </div>
            </div>
          </BentoCard>
        </div>
      </div>
    </section>
  );
}
