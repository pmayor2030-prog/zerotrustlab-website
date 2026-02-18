// src/components/Hero.tsx
import { getTranslation } from '@/lib/i18n';

interface HeroProps {
  locale: string;
}

export const Hero = ({ locale }: HeroProps) => {
  const t = (key: string) => getTranslation(locale, key);

  return (
    <section id="home" className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Background orbs */}
      <div className="absolute inset-0 z-0">
        <div className="orb-1" />
        <div className="orb-2" />
        <div className="orb-3" />
      </div>

      <div className="container relative z-10 grid md:grid-cols-2 gap-12 items-center">
        {/* Content */}
        <div className="space-y-8 fade-in">
          <div>
            <div className="inline-block mb-4 px-4 py-2 bg-purple-500/20 rounded-full border border-purple-500/50">
              <span className="gradient-text font-semibold text-sm">{t('hero_badge')}</span>
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-4">
              {t('hero_title')}
            </h1>
            <p className="text-lg text-text-secondary mb-2">{t('hero_subtitle')}</p>
            <p className="text-lg text-text-secondary">{t('hero_subtitle2')}</p>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4">
            <button className="btn btn-primary">
              {t('btn_consult')}
            </button>
            <button className="btn btn-secondary">
              {t('btn_more')}
            </button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-6 pt-8">
            <div>
              <div className="text-3xl font-bold gradient-text">15+</div>
              <p className="text-text-secondary text-sm">{t('stat_projects')}</p>
            </div>
            <div>
              <div className="text-3xl font-bold gradient-text">99.9%</div>
              <p className="text-text-secondary text-sm">{t('stat_availability')}</p>
            </div>
            <div>
              <div className="text-3xl font-bold gradient-text">24/7</div>
              <p className="text-text-secondary text-sm">{t('stat_security')}</p>
            </div>
          </div>
        </div>

        {/* Visual */}
        <div className="hidden md:flex justify-center slide-up">
          <div className="relative w-64 h-64 md:w-80 md:h-80">
            {/* Shield layers animation */}
            <div className="absolute inset-0 rounded-full border-2 border-purple-500/30 animate-pulse" />
            <div className="absolute inset-8 rounded-full border-2 border-pink-500/30 animate-pulse" style={{ animationDelay: '0.2s' }} />
            <div className="absolute inset-16 rounded-full border-2 border-blue-500/30 animate-pulse" style={{ animationDelay: '0.4s' }} />
            <div className="absolute inset-28 rounded-full bg-gradient-primary flex items-center justify-center">
              <span className="text-white text-4xl">🛡️</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
