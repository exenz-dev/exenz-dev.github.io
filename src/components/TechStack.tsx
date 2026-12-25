import { motion } from 'framer-motion';
import { Boxes, Cpu, Database, TerminalSquare } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { STACK_CATEGORIES, type StackCategory } from '../data/stack';
import { BentoCard } from './BentoCard';

const CATEGORY_ICONS: Record<StackCategory['id'], typeof TerminalSquare> = {
  languages: TerminalSquare,
  frameworks: Boxes,
  databases: Database,
  engineering: Cpu,
};

export function TechStack() {
  const { t } = useLanguage();

  return (
    <section
      id="stack"
      aria-labelledby="stack-heading"
      className="scroll-mt-24 py-12 sm:py-16"
    >
      <div className="mb-7 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="font-mono text-xs font-medium uppercase tracking-widest text-[var(--accent)]">
            {t({ es: '03 // Herramientas', en: '03 // Tooling' })}
          </p>
          <h2
            id="stack-heading"
            className="mt-1.5 text-2xl font-bold text-[var(--text-primary)] sm:text-3xl"
          >
            {t({ es: 'Stack técnico', en: 'Technical stack' })}
          </h2>
        </div>
        <p className="max-w-md text-sm text-[var(--text-secondary)]">
          {t({
            es: 'Tecnologías, bases de datos y prácticas de ingeniería aplicadas en mis proyectos personales y universitarios.',
            en: 'Technologies, databases, and engineering practices applied across personal and university projects.',
          })}
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:gap-5">
        {STACK_CATEGORIES.map((category, idx) => {
          const Icon = CATEGORY_ICONS[category.id];
          return (
            <BentoCard
              key={category.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: idx * 0.06 }}
            >
              <div className="flex h-full flex-col justify-between p-6 sm:p-7">
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <span className="flex h-10 w-10 items-center justify-center rounded-2xl border border-[var(--accent)]/25 bg-[var(--accent-soft)] text-[var(--accent)]">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <div>
                        <h3 className="text-base font-bold text-[var(--text-primary)] sm:text-lg">
                          {t(category.title)}
                        </h3>
                        <p className="mt-0.5 text-xs text-[var(--text-secondary)]">
                          {t(category.subtitle)}
                        </p>
                      </div>
                    </div>

                    <span className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-chip)] px-2 py-0.5 font-mono text-[11px] text-[var(--text-muted)]">
                      {category.items.length}
                    </span>
                  </div>

                  <ul className="mt-5 flex flex-wrap gap-2" role="list">
                    {category.items.map((item, itemIdx) => {
                      const itemName = typeof item.name === 'string' ? item.name : t(item.name);
                      return (
                        <motion.li
                          key={itemIdx}
                          whileHover={{ y: -2 }}
                          transition={{ type: 'spring', stiffness: 450, damping: 28 }}
                          className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-chip)] px-3 py-1.5 text-xs font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--border-hover)] hover:bg-[var(--bg-chip-hover)]"
                        >
                          <span>{itemName}</span>
                          {item.detail && (
                            <span className="font-mono text-[11px] text-[var(--text-muted)]">
                              ({t(item.detail)})
                            </span>
                          )}
                        </motion.li>
                      );
                    })}
                  </ul>
                </div>
              </div>
            </BentoCard>
          );
        })}
      </div>
    </section>
  );
}
