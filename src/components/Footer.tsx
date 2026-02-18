// src/components/Footer.tsx
import { getTranslation } from '@/lib/i18n';

interface FooterProps {
  locale: string;
}

export const Footer = ({ locale }: FooterProps) => {
  const t = (key: string) => getTranslation(locale, key);

  return (
    <footer className="bg-black border-t border-gray-700/50">
      <div className="container py-16">
        {/* Main Footer Content */}
        <div className="grid md:grid-cols-4 gap-8 mb-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-full bg-gradient-primary flex items-center justify-center text-white text-sm font-bold">
                ZT
              </div>
              <span className="font-bold">ZeroTrust Lab</span>
            </div>
            <p className="text-text-secondary text-sm leading-relaxed">
              {t('footer_desc')}
            </p>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-bold mb-4">{t('footer_services')}</h4>
            <ul className="space-y-2 text-text-secondary text-sm">
              <li><a href="#" className="hover:text-white transition-colors">{t('title_consulting')}</a></li>
              <li><a href="#" className="hover:text-white transition-colors">{t('title_implementation')}</a></li>
              <li><a href="#" className="hover:text-white transition-colors">{t('title_operation')}</a></li>
              <li><a href="#" className="hover:text-white transition-colors">{t('title_research')}</a></li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="font-bold mb-4">{t('footer_company')}</h4>
            <ul className="space-y-2 text-text-secondary text-sm">
              <li><a href="#about" className="hover:text-white transition-colors">{t('nav_about')}</a></li>
              <li><a href="#insights" className="hover:text-white transition-colors">{t('nav_insights')}</a></li>
              <li><a href="#contact" className="hover:text-white transition-colors">{t('nav_contact')}</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-bold mb-4">{t('footer_contact')}</h4>
            <ul className="space-y-2 text-text-secondary text-sm">
              <li>📞 {t('contact_phone_val')}</li>
              <li>📧 {t('contact_email_val')}</li>
              <li>{t('footer_address')}</li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-gray-700/50 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-text-secondary text-sm">
          <p>{t('copyright')}</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white transition-colors">{t('footer_privacy')}</a>
            <a href="#" className="hover:text-white transition-colors">{t('footer_terms')}</a>
          </div>
        </div>
      </div>
    </footer>
  );
};
