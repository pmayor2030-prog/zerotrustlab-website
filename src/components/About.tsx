// src/components/About.tsx
import { getTranslation } from '@/lib/i18n';

interface AboutProps {
  locale: string;
}

export const About = ({ locale }: AboutProps) => {
  const t = (key: string) => getTranslation(locale, key);

  const aboutCards = [
    {
      icon: '🎯',
      titleKey: 'about_vision_title',
      descKey: 'about_vision_desc',
    },
    {
      icon: '💡',
      titleKey: 'about_mission_title',
      descKey: 'about_mission_desc',
    },
    {
      icon: '⭐',
      titleKey: 'about_value_title',
      descKey: 'about_value_desc',
    },
  ];

  return (
    <section id="about" className="py-24 bg-gradient-to-b from-dark-bg to-dark-card/30">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">{t('section_about_title')}</h2>
          <p className="section-subtitle">{t('section_about_subtitle')}</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {aboutCards.map((card, idx) => (
            <div key={idx} className="card group hover:shadow-lg hover:shadow-purple-500/20">
              <div className="text-5xl mb-4 group-hover:scale-110 transition-transform duration-300">
                {card.icon}
              </div>
              <h3 className="text-xl font-bold mb-3">{t(card.titleKey)}</h3>
              <p className="text-text-secondary leading-relaxed">{t(card.descKey)}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
