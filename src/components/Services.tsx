// src/components/Services.tsx
'use client';

import { getTranslation } from '@/lib/i18n';
import { SERVICES } from '@/lib/constants';

interface ServicesProps {
  locale: string;
}

export const Services = ({ locale }: ServicesProps) => {
  const t = (key: string) => getTranslation(locale, key);

  const serviceIcons = {
    consulting: '✓',
    implementation: '⬜',
    operation: '⏱',
    research: '🏠',
  };

  return (
    <section id="services" className="py-24">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">{t('section_services_title')}</h2>
          <p className="section-subtitle">{t('section_services_subtitle')}</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {SERVICES.map((service) => (
            <div
              key={service.id}
              className={`card group relative overflow-hidden transition-all duration-300 ${
                service.featured ? 'lg:col-span-1 ring-2 ring-pink-500/50 scale-105' : ''
              }`}
            >
              {/* Badge */}
              {service.featured && (
                <div className="absolute top-4 right-4 px-3 py-1 bg-pink-500 text-white text-xs font-bold rounded-full">
                  {t('badge_popular')}
                </div>
              )}

              {/* Icon */}
              <div className="text-5xl mb-4">{service.icon}</div>

              {/* Title */}
              <h3 className="text-xl font-bold mb-2">{t(service.titleKey)}</h3>

              {/* Description */}
              <p className="text-text-secondary mb-6">{t(service.descKey)}</p>

              {/* Features list */}
              <ul className="space-y-2 mb-6 text-sm text-text-secondary">
                {service.features && service.features.map((featureKey) => (
                  <li key={featureKey}>• {t(featureKey)}</li>
                ))}
              </ul>

              {/* Link */}
              <a href="#" className="inline-flex items-center text-purple-400 hover:text-purple-300 font-semibold">
                {t('btn_view_detail')}
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
