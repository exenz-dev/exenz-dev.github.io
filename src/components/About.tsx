import { motion } from 'framer-motion';
import {
  BrainCircuit,
  Code2,
  Gamepad2,
  Lock,
  ShieldCheck,
  Sparkles,
  UserCheck,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { PROFILE, type InterestItem } from '../data/profile';
import { BentoCard } from './BentoCard';

const INTEREST_ICONS: Record<InterestItem['id'], typeof Code2> = {
  software: Code2,
  ai: BrainCircuit,
  security: ShieldCheck,
  gaming: Gamepad2,
};

export function About() {
  const { t } = useLanguage();

  return (
    <section
      id="sobre-mi"
      aria-labelledby="about-heading"
      className="scroll-mt-24 py-12 sm:py-16"
    >
      <div className="mb-7 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="font-mono text-xs font-medium uppercase tracking-widest text-[var(--accent)]">
            {t({ es: '01 // Perfil', en: '01 // Profile' })}
          </p>
          <h2
            id="about-heading"
            className="mt-1.5 text-2xl font-bold text-[var(--text-primary)] sm:text-3xl"
          >
            {t({ es: 'Sobre mí y forma de trabajar', en: 'About me & how I work' })}
          </h2>
        </div>
        <p className="max-w-md text-sm text-[var(--text-secondary)]">
          {t({
            es: 'Curiosidad técnica, ingeniería práctica y compromiso real con la calidad del software.',
            en: 'Technical curiosity, hands-on engineering, and real commitment to software quality.',
          })}
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12 lg:gap-5">
        {/* Bio Narrative Card */}
        <BentoCard
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.4 }}
          className="lg:col-span-7"
        >
          <div className="flex h-full flex-col justify-between p-6 sm:p-7">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-chip)] px-3 py-1 font-mono text-xs text-[var(--text-secondary)]">
                <Sparkles className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
                <span>{t({ es: 'Perfil cercano y orientado a ingeniería', en: 'Engineering-driven mindset' })}</span>
              </div>
              {PROFILE.aboutParagraphs.map((paragraph, idx) => (
                <p
                  key={idx}
                  className="text-sm leading-relaxed text-[var(--text-secondary)] sm:text-[15px]"
                >
                  {t(paragraph)}
                </p>
              ))}
            </div>

            <div className="mt-6 flex flex-wrap gap-2 border-t border-[var(--border-subtle)] pt-4 font-mono text-xs">
              <span className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-chip)] px-3 py-1.5 text-[var(--text-primary)]">
                {t({ es: 'Graduación prevista: jun. 2027', en: 'Expected graduation: Jun 2027' })}
              </span>
              <span className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-chip)] px-3 py-1.5 text-[var(--text-secondary)]">
                {t({ es: 'Prácticas en Córdoba · Presencial o híbrido', en: 'Internship in Córdoba · On-site or hybrid' })}
              </span>
            </div>
          </div>
        </BentoCard>

        {/* Ongoing TFG Spotlight Card (Strictly NO repo link) */}
        <BentoCard
          accentRim
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.4, delay: 0.06 }}
          className="lg:col-span-5"
        >
          <div className="flex h-full flex-col justify-between p-6 sm:p-7">
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--accent)]/30 bg-[var(--accent-soft)] px-3 py-1 font-mono text-[11px] font-medium text-[var(--accent)]">
                  <Lock className="h-3 w-3" aria-hidden="true" />
                  <span>{t(PROFILE.tfg.badge)}</span>
                </span>
                <span className="font-mono text-[11px] text-[var(--text-muted)]">EPSC · UCO</span>
              </div>

              <h3 className="mt-4 text-lg font-bold leading-snug text-[var(--text-primary)]">
                {t(PROFILE.tfg.title)}
              </h3>

              <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                {t(PROFILE.tfg.description)}
              </p>
            </div>

            <div className="mt-6">
              <div className="flex flex-wrap gap-1.5">
                {PROFILE.tfg.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-chip)] px-2.5 py-1 font-mono text-xs text-[var(--text-primary)]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </BentoCard>

        {/* Interests 2x2 Bento Module */}
        <BentoCard
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.4, delay: 0.1 }}
          className="lg:col-span-7"
        >
          <div className="p-6 sm:p-7">
            <h3 className="font-display text-base font-bold text-[var(--text-primary)]">
              {t({ es: 'Intereses técnicos principales', en: 'Core technical interests' })}
            </h3>
            <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {PROFILE.interests.map((interest) => {
                const Icon = INTEREST_ICONS[interest.id];
                return (
                  <motion.div
                    key={interest.id}
                    whileHover={{ y: -2 }}
                    transition={{ type: 'spring', stiffness: 400, damping: 28 }}
                    className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-chip)] p-4 transition-colors hover:border-[var(--border-hover)]"
                  >
                    <div className="flex items-center gap-2.5">
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[var(--accent-soft)] text-[var(--accent)]">
                        <Icon className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <h4 className="text-sm font-semibold leading-tight text-[var(--text-primary)]">
                        {t(interest.title)}
                      </h4>
                    </div>
                    <p className="mt-2.5 text-xs leading-relaxed text-[var(--text-secondary)]">
                      {t(interest.description)}
                    </p>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </BentoCard>

        {/* Soft Skills Bento Module */}
        <BentoCard
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.4, delay: 0.14 }}
          className="lg:col-span-5"
        >
          <div className="flex h-full flex-col justify-between p-6 sm:p-7">
            <div>
              <div className="flex items-center gap-2">
                <UserCheck className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
                <h3 className="font-display text-base font-bold text-[var(--text-primary)]">
                  {t({ es: 'Soft Skills', en: 'Soft Skills' })}
                </h3>
              </div>
              <p className="mt-1.5 text-xs text-[var(--text-secondary)]">
                {t({
                  es: 'Competencias transversales reforzadas en proyectos colaborativos Scrum y desarrollos individuales.',
                  en: 'Cross-functional skills strengthened across Scrum team projects and solo builds.',
                })}
              </p>

              <ul className="mt-4 flex flex-col gap-2" role="list">
                {PROFILE.softSkills.map((skill, idx) => (
                  <li
                    key={idx}
                    className="flex items-center gap-2.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-chip)] px-3.5 py-2 text-xs font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--border-hover)]"
                  >
                    <span
                      aria-hidden="true"
                      className="h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]"
                    />
                    <span>{t(skill)}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </BentoCard>
      </div>
    </section>
  );
}
