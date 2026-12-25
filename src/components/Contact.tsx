import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Check, Copy, Download, Mail, MapPin } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { PROFILE } from '../data/profile';
import { BentoCard } from './BentoCard';
import { GitHubIcon, LinkedInIcon } from './BrandIcons';

export function Contact() {
  const { t } = useLanguage();
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      // Fallback for restricted clipboard permissions
      const input = document.createElement('input');
      input.value = PROFILE.email;
      document.body.appendChild(input);
      input.select();
      document.execCommand('copy');
      document.body.removeChild(input);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    }
  };

  const socialProfiles = [
    {
      name: 'LinkedIn',
      handle: 'sergio-sampedro-guerrero',
      subtitle: { es: 'Perfil profesional y trayectoria', en: 'Professional profile' },
      url: PROFILE.links.linkedin,
      icon: LinkedInIcon,
    },
    {
      name: t({ es: 'GitHub personal', en: 'Personal GitHub' }),
      handle: '@exenz-dev',
      subtitle: { es: 'Backlog Project y proyectos propios', en: 'Backlog Project & personal work' },
      url: PROFILE.links.githubPersonal,
      icon: GitHubIcon,
    },
    {
      name: t({ es: 'GitHub académico', en: 'Academic GitHub' }),
      handle: '@i22sagus',
      subtitle: { es: 'Repositorios universitarios (UCO)', en: 'University repositories (UCO)' },
      url: PROFILE.links.githubAcademic,
      icon: GitHubIcon,
    },
  ];

  return (
    <section
      id="contacto"
      aria-labelledby="contact-heading"
      className="scroll-mt-24 py-12 sm:py-16"
    >
      <div className="mb-7">
        <p className="font-mono text-xs font-medium uppercase tracking-widest text-[var(--accent)]">
          {t({ es: '05 // Contacto', en: '05 // Contact' })}
        </p>
        <h2
          id="contact-heading"
          className="mt-1.5 text-2xl font-bold text-[var(--text-primary)] sm:text-3xl"
        >
          {t({ es: 'Hablemos sobre prácticas curriculares', en: 'Let’s talk about internships' })}
        </h2>
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12 lg:gap-5">
        {/* Direct Email & CV Download Card */}
        <BentoCard
          accentRim
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.4 }}
          className="lg:col-span-7"
        >
          <div className="flex h-full flex-col justify-between p-6 sm:p-8">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-[var(--status-active)]/30 bg-[var(--status-active-soft)] px-3 py-1 font-mono text-xs font-medium text-[var(--status-active)]">
                <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{t(PROFILE.internshipModalityShort)}</span>
              </div>

              <h3 className="mt-4 text-xl font-bold text-[var(--text-primary)] sm:text-2xl">
                {t({
                  es: '¿Buscas un perfil junior con ganas de aprender y construir?',
                  en: 'Looking for a motivated engineering intern ready to build?',
                })}
              </h3>

              <p className="mt-2.5 max-w-xl text-sm leading-relaxed text-[var(--text-secondary)]">
                {t({
                  es: 'Si en tu equipo tenéis una oportunidad de prácticas curriculares a jornada completa en Córdoba (modalidad presencial o híbrida) o quieres saber más sobre cualquiera de mis proyectos, escríbeme directamente por correo o LinkedIn.',
                  en: 'If your team has a full-time curricular internship opening in Córdoba (on-site or hybrid) or you would like to know more about any of my projects, feel free to reach out via email or LinkedIn.',
                })}
              </p>

              {/* Interactive copyable email bar */}
              <div className="mt-6 flex flex-col gap-2.5 sm:flex-row sm:items-center">
                <div className="flex flex-1 items-center justify-between gap-2 rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-chip)] px-4 py-3">
                  <div className="flex min-w-0 items-center gap-2.5">
                    <Mail className="h-4 w-4 shrink-0 text-[var(--accent)]" aria-hidden="true" />
                    <a
                      href={`mailto:${PROFILE.email}`}
                      className="truncate font-mono text-xs font-medium text-[var(--text-primary)] transition-colors hover:text-[var(--accent)] sm:text-sm"
                    >
                      {PROFILE.email}
                    </a>
                  </div>

                  <motion.button
                    type="button"
                    whileTap={{ scale: 0.94 }}
                    onClick={handleCopyEmail}
                    aria-label={t({
                      es: 'Copiar dirección de correo electrónico',
                      en: 'Copy email address',
                    })}
                    className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-1.5 font-mono text-xs font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--border-hover)] hover:text-[var(--accent)]"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-[var(--status-active)]" aria-hidden="true" />
                        <span className="text-[var(--status-active)]">
                          {t({ es: 'Copiado', en: 'Copied' })}
                        </span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{t({ es: 'Copiar', en: 'Copy' })}</span>
                      </>
                    )}
                  </motion.button>
                </div>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-[var(--border-subtle)] pt-5">
              <motion.a
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                href={`mailto:${PROFILE.email}`}
                className="inline-flex items-center gap-2 rounded-2xl bg-[var(--accent)] px-5 py-3 text-sm font-semibold text-[var(--accent-foreground)] shadow-lg shadow-[var(--accent)]/15 transition-colors hover:bg-[var(--accent-hover)]"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                <span>{t({ es: 'Enviar correo', en: 'Send email' })}</span>
              </motion.a>

              <motion.a
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                href={PROFILE.cvPath}
                download={PROFILE.cvFileName}
                className="inline-flex items-center gap-2 rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-chip)] px-5 py-3 text-sm font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--border-hover)] hover:bg-[var(--bg-chip-hover)]"
              >
                <Download className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
                <span>{t({ es: 'Descargar CV (PDF)', en: 'Download CV (PDF)' })}</span>
              </motion.a>
            </div>
          </div>
        </BentoCard>

        {/* Public Profiles Bento Stack */}
        <div className="flex flex-col gap-4 lg:col-span-5 lg:gap-4">
          {socialProfiles.map((profile, idx) => {
            const Icon = profile.icon;
            return (
              <BentoCard
                key={profile.url}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.35, delay: idx * 0.06 }}
              >
                <a
                  href={profile.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between gap-4 p-5 sm:p-6"
                >
                  <div className="flex items-center gap-3.5">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-chip)] text-[var(--text-primary)] transition-colors group-hover:border-[var(--accent)]/40 group-hover:bg-[var(--accent-soft)] group-hover:text-[var(--accent)]">
                      <Icon className="h-5 w-5" />
                    </span>
                    <div>
                      <p className="font-display text-sm font-bold text-[var(--text-primary)] transition-colors group-hover:text-[var(--accent)]">
                        {profile.name}
                      </p>
                      <p className="font-mono text-xs text-[var(--accent)]">{profile.handle}</p>
                      <p className="mt-0.5 text-xs text-[var(--text-secondary)]">
                        {t(profile.subtitle)}
                      </p>
                    </div>
                  </div>

                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-chip)] text-[var(--text-secondary)] transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:border-[var(--border-hover)] group-hover:text-[var(--accent)]">
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </span>
                </a>
              </BentoCard>
            );
          })}
        </div>
      </div>
    </section>
  );
}
