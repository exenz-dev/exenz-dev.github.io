import { Award, Briefcase, Calendar, CheckCircle2, GraduationCap, Languages } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { PROFILE } from '../data/profile';
import { BentoCard } from './BentoCard';

export function Education() {
  const { t } = useLanguage();

  return (
    <section
      id="formacion"
      aria-labelledby="education-heading"
      className="scroll-mt-24 py-12 sm:py-16"
    >
      <div className="mb-7">
        <p className="font-mono text-xs font-medium uppercase tracking-widest text-[var(--accent)]">
          {t({ es: '04 // Formación académica', en: '04 // Academic background' })}
        </p>
        <h2
          id="education-heading"
          className="mt-1.5 text-2xl font-bold text-[var(--text-primary)] sm:text-3xl"
        >
          {t({ es: 'Formación e idiomas', en: 'Education & languages' })}
        </h2>
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12 lg:gap-5">
        {/* Degree Card */}
        <BentoCard
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.4 }}
          className="lg:col-span-7"
        >
          <div className="flex h-full flex-col justify-between p-6 sm:p-7">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-2 rounded-xl border border-[var(--accent)]/25 bg-[var(--accent-soft)] px-3 py-1 font-mono text-xs font-medium text-[var(--accent)]">
                  <GraduationCap className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>UCO · EPSC</span>
                </span>
                <span className="inline-flex items-center gap-1.5 font-mono text-xs text-[var(--text-muted)]">
                  <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                  {t(PROFILE.education.period)}
                </span>
              </div>

              <h3 className="mt-4 text-xl font-bold text-[var(--text-primary)] sm:text-2xl">
                {t(PROFILE.education.degree)}
              </h3>
              <p className="mt-1 text-sm font-semibold text-[var(--accent)]">
                {t(PROFILE.education.major)}
              </p>
              <p className="mt-1 text-sm text-[var(--text-secondary)]">
                {t(PROFILE.education.institution)}
              </p>

              <div className="mt-5 flex items-start gap-2.5 rounded-2xl border border-[var(--status-active)]/25 bg-[var(--status-active-soft)] p-3.5">
                <CheckCircle2
                  className="mt-0.5 h-4 w-4 shrink-0 text-[var(--status-active)]"
                  aria-hidden="true"
                />
                <p className="text-xs font-medium leading-relaxed text-[var(--text-primary)] sm:text-sm">
                  {t(PROFILE.currentStatusDetail)}
                </p>
              </div>
            </div>

            {/* Brief TFG note without repo link */}
            <div className="mt-5 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-chip)] p-4">
              <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                {t({ es: 'Trabajo de Fin de Grado en curso', en: 'Ongoing Bachelor’s Thesis' })}
              </p>
              <p className="mt-1.5 text-sm font-semibold text-[var(--text-primary)]">
                {t(PROFILE.tfg.title)}
              </p>
              <p className="mt-1 text-xs leading-relaxed text-[var(--text-secondary)]">
                {t(PROFILE.tfg.description)}
              </p>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {PROFILE.tfg.stack.map((item) => (
                  <span
                    key={item}
                    className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2 py-0.5 font-mono text-[11px] text-[var(--text-primary)]"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </BentoCard>

        {/* Languages & Internship Objective Column */}
        <div className="flex flex-col gap-4 lg:col-span-5 lg:gap-5">
          {/* Languages Card */}
          <BentoCard
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4, delay: 0.08 }}
          >
            <div className="p-6 sm:p-7">
              <div className="flex items-center gap-2.5">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-[var(--accent)]/25 bg-[var(--accent-soft)] text-[var(--accent)]">
                  <Languages className="h-4 w-4" aria-hidden="true" />
                </span>
                <h3 className="text-lg font-bold text-[var(--text-primary)]">
                  {t({ es: 'Idiomas', en: 'Languages' })}
                </h3>
              </div>

              <div className="mt-4 space-y-3">
                {PROFILE.languages.map((language, idx) => (
                  <div
                    key={idx}
                    className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-chip)] p-4"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-display text-sm font-bold text-[var(--text-primary)]">
                        {t(language.name)}
                      </span>
                      <span className="inline-flex items-center gap-1 rounded-full border border-[var(--accent)]/30 bg-[var(--accent-soft)] px-2.5 py-0.5 font-mono text-xs font-semibold text-[var(--accent)]">
                        {idx === 1 && <Award className="h-3 w-3" aria-hidden="true" />}
                        {t(language.level)}
                      </span>
                    </div>
                    <p className="mt-1.5 text-xs text-[var(--text-secondary)]">
                      {t(language.detail)}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </BentoCard>

          {/* Internship Availability Focus Card */}
          <BentoCard
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4, delay: 0.14 }}
            className="flex-1"
          >
            <div className="flex h-full flex-col justify-between p-6 sm:p-7">
              <div className="flex items-center gap-2.5">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-[var(--status-active)]/30 bg-[var(--status-active-soft)] text-[var(--status-active)]">
                  <Briefcase className="h-4 w-4" aria-hidden="true" />
                </span>
                <h3 className="text-base font-bold text-[var(--text-primary)]">
                  {t({ es: 'Búsqueda actual', en: 'Current goal' })}
                </h3>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                {t(PROFILE.internshipObjective)}
              </p>
            </div>
          </BentoCard>
        </div>
      </div>
    </section>
  );
}
