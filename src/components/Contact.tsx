// src/components/Contact.tsx
'use client';

import { useState } from 'react';
import { getTranslation } from '@/lib/i18n';

interface ContactProps {
  locale: string;
}

export const Contact = ({ locale }: ContactProps) => {
  const t = (key: string) => getTranslation(locale, key);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <section id="contact" className="py-24">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">{t('section_contact_title')}</h2>
          <p className="section-subtitle">{t('section_contact_subtitle')}</p>
        </div>

        <div className="grid md:grid-cols-2 gap-12">
          {/* Info */}
          <div className="space-y-8">
            <h3 className="text-2xl font-bold">{t('contact_company_name')}</h3>

            {[
              { icon: '📍', labelKey: 'contact_address_label', valueKey: 'contact_address_val' },
              { icon: '📞', labelKey: 'contact_phone_label', valueKey: 'contact_phone_val' },
              { icon: '📧', labelKey: 'contact_email_label', valueKey: 'contact_email_val' },
              { icon: '⏰', labelKey: 'contact_hours_label', valueKey: 'contact_hours_val' },
            ].map((item, idx) => (
              <div key={idx} className="flex gap-4">
                <span className="text-2xl">{item.icon}</span>
                <div>
                  <h4 className="font-bold text-white mb-1">{t(item.labelKey)}</h4>
                  <p className="text-text-secondary">
                    {t(item.valueKey)}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="card space-y-6">
            {submitted && (
              <div className="p-4 bg-green-500/20 border border-green-500/50 rounded-lg text-green-400">
                {t('contact_form_success')}
              </div>
            )}

            <div>
              <label className="block text-sm font-medium mb-2">{t('contact_form_company')}</label>
              <input
                type="text"
                required
                className="w-full px-4 py-2 bg-dark-hover border border-gray-600 rounded-lg focus:outline-none focus:border-purple-500"
              />
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-2">{t('contact_form_name')}</label>
                <input
                  type="text"
                  required
                  className="w-full px-4 py-2 bg-dark-hover border border-gray-600 rounded-lg focus:outline-none focus:border-purple-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">{t('contact_form_title')}</label>
                <input
                  type="text"
                  className="w-full px-4 py-2 bg-dark-hover border border-gray-600 rounded-lg focus:outline-none focus:border-purple-500"
                />
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-2">{t('contact_form_email')}</label>
                <input
                  type="email"
                  required
                  className="w-full px-4 py-2 bg-dark-hover border border-gray-600 rounded-lg focus:outline-none focus:border-purple-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">{t('contact_form_phone')}</label>
                <input
                  type="tel"
                  required
                  className="w-full px-4 py-2 bg-dark-hover border border-gray-600 rounded-lg focus:outline-none focus:border-purple-500"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">{t('contact_form_service')}</label>
              <select
                required
                className="w-full px-4 py-2 bg-dark-hover border border-gray-600 rounded-lg focus:outline-none focus:border-purple-500"
              >
                <option value="">{t('contact_form_select')}</option>
                <option value="consulting">{t('contact_form_service_consult')}</option>
                <option value="implementation">{t('contact_form_service_impl')}</option>
                <option value="operation">{t('contact_form_service_oper')}</option>
                <option value="research">{t('contact_form_service_rd')}</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">{t('contact_form_message')}</label>
              <textarea
                required
                rows={4}
                className="w-full px-4 py-2 bg-dark-hover border border-gray-600 rounded-lg focus:outline-none focus:border-purple-500"
              />
            </div>

            <button type="submit" className="btn btn-primary w-full">
              {t('contact_form_submit')}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};
