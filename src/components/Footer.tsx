import { ArrowUp } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { PROFILE } from '../data/profile';

export function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="mt-8 border-t border-[var(--border-subtle)]">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 py-8 text-center sm:flex-row sm:px-6 sm:text-left lg:px-8">
        <div>
          <p className="font-display text-sm font-semibold text-[var(--text-primary)]">
            {PROFILE.fullName}
          </p>
          <p className="mt-0.5 font-mono text-xs text-[var(--text-muted)]">
            {t({
              es: 'Ingeniería Informática (EPSC · UCO) · Guadalcanal (Sevilla), España',
              en: 'Computer Engineering (EPSC · UCO) · Guadalcanal (Seville), Spain',
            })}
          </p>
        </div>

        <a
          href="#inicio"
          aria-label={t({ es: 'Volver arriba', en: 'Back to top' })}
          className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-chip)] px-3.5 py-2 font-mono text-xs font-medium text-[var(--text-secondary)] transition-colors hover:border-[var(--border-hover)] hover:text-[var(--text-primary)]"
        >
          <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
          <span>{t({ es: 'Volver arriba', en: 'Back to top' })}</span>
        </a>
      </div>
    </footer>
  );
}
