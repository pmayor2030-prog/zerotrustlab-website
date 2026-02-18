// src/app/page.tsx
'use client';

import { useState } from 'react';
import { Navigation } from '@/components/Navigation';
import { Hero } from '@/components/Hero';
import { About } from '@/components/About';
import { Services } from '@/components/Services';
import { Solutions } from '@/components/Solutions';
import { Process } from '@/components/Process';
import { Contact } from '@/components/Contact';
import { Footer } from '@/components/Footer';

export default function Home() {
  // 언어 상태 관리 (기본값: 한국어)
  const [locale, setLocale] = useState('ko');

  // 언어 변경 함수
  const handleLocaleChange = (newLocale: string) => {
    setLocale(newLocale);
  };

  return (
    <>
      <Navigation locale={locale} onLocaleChange={handleLocaleChange} />
      <main className="pt-16">
        <Hero locale={locale} />
        <About locale={locale} />
        <Services locale={locale} />
        <Solutions locale={locale} />
        <Process locale={locale} />
        <Contact locale={locale} />
      </main>
      <Footer locale={locale} />
    </>
  );
}
