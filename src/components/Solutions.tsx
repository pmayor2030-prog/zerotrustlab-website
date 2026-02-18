// src/components/Solutions.tsx
'use client';

import { useState } from 'react';
import { getTranslation } from '@/lib/i18n';
import { SOLUTIONS } from '@/lib/constants';

interface SolutionsProps {
  locale: string;
}

const solutionDetails: Record<string, any> = {
  identity: {
    titleKey: 'sol_id_title',
    descKey: 'sol_id_desc',
  },
  device: {
    titleKey: 'sol_dev_title',
    descKey: 'sol_dev_desc',
  },
  network: {
    titleKey: 'sol_net_title',
    descKey: 'sol_net_desc',
  },
  application: {
    titleKey: 'sol_app_title',
    descKey: 'sol_app_desc',
  },
  data: {
    titleKey: 'sol_data_title',
    descKey: 'sol_data_desc',
  },
  visibility: {
    titleKey: 'sol_vis_title',
    descKey: 'sol_vis_desc',
  },
  automation: {
    titleKey: 'sol_auto_title',
    descKey: 'sol_auto_desc',
  },
};

export const Solutions = ({ locale }: SolutionsProps) => {
  const [activeTab, setActiveTab] = useState('identity');
  const t = (key: string) => getTranslation(locale, key);

  return (
    <section id="solutions" className="py-24 bg-gradient-to-b from-dark-bg to-dark-card/30">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">{t('section_solutions_title')}</h2>
          <p className="section-subtitle">{t('section_solutions_subtitle')}</p>
        </div>

        {/* Tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {SOLUTIONS.map((solution) => (
            <button
              key={solution.id}
              onClick={() => setActiveTab(solution.id)}
              className={`px-4 py-2 rounded-lg font-semibold transition-all duration-300 ${
                activeTab === solution.id
                  ? 'bg-gradient-primary text-white shadow-lg shadow-purple-500/50'
                  : 'bg-dark-card text-text-secondary hover:bg-dark-hover'
              }`}
            >
              {t(solution.labelKey)}
            </button>
          ))}
        </div>

        {/* Content */}
        <div className="card">
          {Object.entries(solutionDetails).map(([solutionId, details]) => (
            <div
              key={solutionId}
              className={`${activeTab === solutionId ? 'block' : 'hidden'} fade-in`}
            >
              <h3 className="text-3xl font-bold mb-4">{t(details.titleKey)}</h3>
              <p className="text-lg text-text-secondary mb-8">{t(details.descKey)}</p>

              {/* Example technologies - 실제로는 동적으로 로드되어야 함 */}
              <div className="grid md:grid-cols-2 gap-8">
                <div className="bg-dark-hover rounded-lg p-6">
                  <h4 className="text-xl font-bold mb-2">{t('sol_tech1')}</h4>
                  <p className="text-text-secondary mb-4">{t('sol_related')}</p>
                  <ul className="space-y-2 text-sm text-text-secondary">
                    <li>✓ {t('sol_feature1')}</li>
                    <li>✓ {t('sol_feature2')}</li>
                    <li>✓ {t('sol_feature3')}</li>
                  </ul>
                </div>
                <div className="bg-dark-hover rounded-lg p-6">
                  <h4 className="text-xl font-bold mb-2">{t('sol_tech2')}</h4>
                  <p className="text-text-secondary mb-4">{t('sol_related')}</p>
                  <ul className="space-y-2 text-sm text-text-secondary">
                    <li>✓ {t('sol_feature1')}</li>
                    <li>✓ {t('sol_feature2')}</li>
                    <li>✓ {t('sol_feature3')}</li>
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
