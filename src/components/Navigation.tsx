// src/components/Navigation.tsx
'use client';

import { useState } from 'react';
import Link from 'next/link';
import { getTranslation } from '@/lib/i18n';

interface NavigationProps {
  locale: string;
  onLocaleChange?: (locale: string) => void;
}

export const Navigation = ({ locale, onLocaleChange }: NavigationProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const t = (key: string) => getTranslation(locale, key);

  // 언어 변경 핸들러
  const handleLanguageChange = (lang: string) => {
    if (onLocaleChange) {
      onLocaleChange(lang);
    }
  };

  const navLinks = [
    { href: '#home', label: t('nav_home') },
    { href: '#about', label: t('nav_about') },
    { href: '#services', label: t('nav_services') },
    { href: '#solutions', label: t('nav_solutions') },
    { href: '#insights', label: t('nav_insights') },
    { href: '#process', label: t('nav_process') },
    { href: '#contact', label: t('nav_contact') },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-black/80 backdrop-blur-md border-b border-gray-700/50">
      <div className="container flex items-center justify-between py-4">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 text-xl font-bold">
          <div className="w-10 h-10 rounded-full bg-gradient-primary flex items-center justify-center text-white font-bold">
            ZT
          </div>
          <span className="gradient-text">ZeroTrust Lab</span>
        </Link>

        {/* Desktop Menu */}
        <div className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-text-secondary hover:text-white transition-colors duration-300 text-sm font-medium"
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* Language Switcher */}
        <div className="hidden sm:flex items-center gap-2 ml-auto mr-4">
          {['ko', 'en', 'ja'].map((lang) => (
            <button
              key={lang}
              onClick={() => handleLanguageChange(lang)}
              className={`px-2 py-1 text-xs font-bold rounded transition-all ${
                locale === lang
                  ? 'bg-gradient-primary text-white'
                  : 'bg-gray-700/30 text-text-secondary hover:bg-gray-600/30'
              }`}
            >
              {lang.toUpperCase()}
            </button>
          ))}
        </div>

        {/* Mobile Menu Toggle */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="lg:hidden flex flex-col gap-1.5"
        >
          <div className={`w-6 h-0.5 bg-white transition-transform ${isOpen ? 'rotate-45 translate-y-2' : ''}`} />
          <div className={`w-6 h-0.5 bg-white transition-opacity ${isOpen ? 'opacity-0' : ''}`} />
          <div className={`w-6 h-0.5 bg-white transition-transform ${isOpen ? '-rotate-45 -translate-y-2' : ''}`} />
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="lg:hidden bg-black/95 border-t border-gray-700/50">
          <div className="container py-4 flex flex-col gap-4">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-text-secondary hover:text-white transition-colors block"
                onClick={() => setIsOpen(false)}
              >
                {link.label}
              </a>
            ))}
            
            {/* Mobile Language Switcher */}
            <div className="flex gap-2 mt-4 pt-4 border-t border-gray-700/30">
              {['ko', 'en', 'ja'].map((lang) => (
                <button
                  key={lang}
                  onClick={() => {
                    handleLanguageChange(lang);
                    setIsOpen(false);
                  }}
                  className={`flex-1 px-2 py-1 text-xs font-bold rounded transition-all ${
                    locale === lang
                      ? 'bg-gradient-primary text-white'
                      : 'bg-gray-700/30 text-text-secondary hover:bg-gray-600/30'
                  }`}
                >
                  {lang.toUpperCase()}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};
