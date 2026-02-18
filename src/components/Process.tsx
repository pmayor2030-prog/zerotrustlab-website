// src/components/Process.tsx
import { getTranslation } from '@/lib/i18n';
import { PROCESS_STEPS } from '@/lib/constants';

interface ProcessProps {
  locale: string;
}

export const Process = ({ locale }: ProcessProps) => {
  const t = (key: string) => getTranslation(locale, key);

  return (
    <section id="process" className="py-24 bg-gradient-to-b from-dark-bg to-dark-card/30">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">{t('section_process_title')}</h2>
          <p className="section-subtitle">{t('section_process_subtitle')}</p>
        </div>

        <div className="space-y-8">
          {PROCESS_STEPS.map((step, idx) => (
            <div key={step.step} className="card group">
              <div className="flex gap-6">
                {/* Step number */}
                <div className="flex-shrink-0">
                  <div className="w-16 h-16 rounded-full bg-gradient-primary flex items-center justify-center text-white text-2xl font-bold group-hover:shadow-lg group-hover:shadow-purple-500/50 transition-all duration-300">
                    {String(step.step).padStart(2, '0')}
                  </div>
                </div>

                {/* Content */}
                <div className="flex-grow">
                  <h3 className="text-2xl font-bold mb-2">{t(step.titleKey)}</h3>
                  <p className="text-text-secondary leading-relaxed mb-4">{t(step.descKey)}</p>

                  {/* Dummy feature list */}
                  <ul className="grid sm:grid-cols-2 gap-2 text-sm text-text-secondary">
                    <li>✓ {t('proc_activity1')}</li>
                    <li>✓ {t('proc_activity2')}</li>
                    <li>✓ {t('proc_activity3')}</li>
                    <li>✓ {t('proc_activity4')}</li>
                  </ul>
                </div>
              </div>

              {/* Connector line */}
              {idx < PROCESS_STEPS.length - 1 && (
                <div className="mt-6 pl-8 h-12 border-l-2 border-dashed border-purple-500/30" />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
