import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Download, Menu, Moon, Sun, X } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { useLanguage } from '../context/LanguageContext';
import { NAV_ITEMS, PROFILE } from '../data/profile';

export function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const { lang, setLang, t } = useLanguage();
  const [activeSection, setActiveSection] = useState<string>('inicio');
  const [mobileOpen, setMobileOpen] = useState(false);
  const clickLockUntilRef = useRef<number>(0);

  const handleNavClick = (sectionId: string) => {
    clickLockUntilRef.current = performance.now() + 750;
    setActiveSection(sectionId);
    setMobileOpen(false);
  };

  useEffect(() => {
    let rafId = 0;

    const updateActiveSection = () => {
      rafId = 0;
      if (performance.now() < clickLockUntilRef.current) return;

      const sections = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(
        (el): el is HTMLElement => Boolean(el)
      );
      if (sections.length === 0) return;

      const scrollY = window.scrollY;
      const viewportHeight = window.innerHeight;
      const docHeight = document.documentElement.scrollHeight;

      if (scrollY <= 40) {
        setActiveSection(sections[0].id);
        return;
      }

      if (scrollY + viewportHeight >= docHeight - 24) {
        setActiveSection(sections[sections.length - 1].id);
        return;
      }

      // Reference line right below the floating navbar (~30% down the viewport)
      const activationLine = Math.min(viewportHeight * 0.32, 260);
      let current = sections[0].id;

      for (const section of sections) {
        const rect = section.getBoundingClientRect();
        if (rect.top <= activationLine) {
          current = section.id;
        } else {
          break;
        }
      }

      setActiveSection(current);
    };

    const scheduleUpdate = () => {
      if (rafId === 0) {
        rafId = window.requestAnimationFrame(updateActiveSection);
      }
    };

    const releaseClickLock = () => {
      clickLockUntilRef.current = 0;
      scheduleUpdate();
    };

    updateActiveSection();

    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', scheduleUpdate, { passive: true });
    window.addEventListener('wheel', releaseClickLock, { passive: true });
    window.addEventListener('touchstart', releaseClickLock, { passive: true });

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('resize', scheduleUpdate);
      window.removeEventListener('wheel', releaseClickLock);
      window.removeEventListener('touchstart', releaseClickLock);
    };
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <header className="sticky top-4 z-40 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
      <nav
        aria-label={t({ es: 'Navegación principal', en: 'Main navigation' })}
        className="bento-glass-strong flex items-center justify-between gap-3 rounded-2xl px-3.5 py-2.5 sm:px-4"
      >
        {/* Brand monogram */}
        <a
          href="#inicio"
          onClick={() => handleNavClick('inicio')}
          className="group flex items-center gap-2.5 rounded-xl px-1.5 py-1 transition-colors hover:text-[var(--accent)]"
          aria-label={t({
            es: 'Sergio Sampedro Guerrero - Ir al inicio',
            en: 'Sergio Sampedro Guerrero - Go to top',
          })}
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-xl border border-[var(--accent)]/35 bg-[var(--accent-soft)] font-mono text-xs font-semibold tracking-tight text-[var(--accent)] transition-transform duration-200 group-hover:scale-105">
            {PROFILE.initials}
          </span>
          <span className="hidden font-display text-sm font-bold tracking-tight text-[var(--text-primary)] sm:inline">
            Sergio Sampedro
          </span>
        </a>

        {/* Desktop navigation links with animated active pill */}
        <ul className="hidden items-center gap-1 lg:flex" role="list">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  onClick={() => handleNavClick(item.id)}
                  aria-current={isActive ? 'location' : undefined}
                  className={`relative isolate rounded-xl px-3 py-1.5 text-sm font-medium transition-colors ${
                    isActive
                      ? 'text-[var(--text-primary)]'
                      : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="activeNavPill"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 z-0 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-chip)]"
                    />
                  )}
                  <span className="relative z-10">{t(item.label)}</span>
                </a>
              </li>
            );
          })}
        </ul>

        {/* Right utility controls */}
        <div className="flex items-center gap-1.5 sm:gap-2">
          {/* ES / EN segmented toggle */}
          <div
            role="group"
            aria-label={t({ es: 'Selector de idioma', en: 'Language selector' })}
            className="flex items-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-chip)] p-0.5 font-mono text-xs"
          >
            {(['es', 'en'] as const).map((code) => {
              const selected = lang === code;
              return (
                <button
                  key={code}
                  type="button"
                  onClick={() => setLang(code)}
                  aria-pressed={selected}
                  className={`relative isolate cursor-pointer rounded-lg px-2 py-1 font-medium uppercase transition-colors ${
                    selected
                      ? 'text-[var(--accent-foreground)]'
                      : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  {selected && (
                    <motion.span
                      layoutId="activeLangThumb"
                      transition={{ type: 'spring', stiffness: 460, damping: 34 }}
                      className="absolute inset-0 z-0 rounded-lg bg-[var(--accent)] shadow-sm"
                    />
                  )}
                  <span className="relative z-10">{code}</span>
                </button>
              );
            })}
          </div>

          {/* Theme toggle */}
          <motion.button
            type="button"
            whileTap={{ scale: 0.92 }}
            onClick={toggleTheme}
            aria-label={
              theme === 'dark'
                ? t({ es: 'Cambiar a modo claro', en: 'Switch to light mode' })
                : t({ es: 'Cambiar a modo oscuro', en: 'Switch to dark mode' })
            }
            title={
              theme === 'dark'
                ? t({ es: 'Modo claro', en: 'Light mode' })
                : t({ es: 'Modo oscuro', en: 'Dark mode' })
            }
            className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-chip)] text-[var(--text-secondary)] transition-colors hover:border-[var(--border-hover)] hover:text-[var(--text-primary)]"
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={theme}
                initial={{ rotate: -25, opacity: 0, scale: 0.7 }}
                animate={{ rotate: 0, opacity: 1, scale: 1 }}
                exit={{ rotate: 25, opacity: 0, scale: 0.7 }}
                transition={{ duration: 0.16 }}
              >
                {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
              </motion.span>
            </AnimatePresence>
          </motion.button>

          {/* Compact CV download button */}
          <motion.a
            whileHover={{ y: -1 }}
            whileTap={{ scale: 0.97 }}
            href={PROFILE.cvPath}
            download={PROFILE.cvFileName}
            className="hidden items-center gap-1.5 rounded-xl bg-[var(--accent)] px-3.5 py-2 text-xs font-semibold text-[var(--accent-foreground)] shadow-sm transition-colors hover:bg-[var(--accent-hover)] sm:inline-flex"
          >
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            <span>CV</span>
          </motion.a>

          {/* Mobile menu button */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={
              mobileOpen
                ? t({ es: 'Cerrar menú', en: 'Close menu' })
                : t({ es: 'Abrir menú', en: 'Open menu' })
            }
            className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-chip)] text-[var(--text-primary)] transition-colors hover:border-[var(--border-hover)] lg:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </nav>

      {/* Mobile navigation drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-navigation-drawer"
            initial={{ opacity: 0, y: -10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.18 }}
            className="bento-glass-strong mt-2 rounded-2xl p-3 lg:hidden"
          >
            <ul className="flex flex-col gap-1" role="list">
              {NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      onClick={() => handleNavClick(item.id)}
                      className={`flex items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors ${
                        isActive
                          ? 'bg-[var(--accent-soft)] text-[var(--accent)]'
                          : 'text-[var(--text-secondary)] hover:bg-[var(--bg-chip)] hover:text-[var(--text-primary)]'
                      }`}
                    >
                      <span>{t(item.label)}</span>
                      {isActive && (
                        <span
                          aria-hidden="true"
                          className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]"
                        />
                      )}
                    </a>
                  </li>
                );
              })}
            </ul>
            <div className="mt-2.5 border-t border-[var(--border-subtle)] pt-2.5">
              <a
                href={PROFILE.cvPath}
                download={PROFILE.cvFileName}
                onClick={() => setMobileOpen(false)}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-[var(--accent)] px-4 py-2.5 text-sm font-semibold text-[var(--accent-foreground)] transition-colors hover:bg-[var(--accent-hover)]"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>{t({ es: 'Descargar CV (PDF)', en: 'Download CV (PDF)' })}</span>
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
