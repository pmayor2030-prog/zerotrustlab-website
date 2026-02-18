# ZeroTrust Lab Website - README

## 프로젝트 개요

ZeroTrust Lab 웹사이트의 Next.js + Tailwind CSS 구현 버전입니다.  
bkit의 best practices를 적용하여 현대적이고 확장 가능한 구조로 재구성되었습니다.

## 🚀 시작하기

### 필수 요구사항
- Node.js 18+
- npm 또는 yarn

### 설치

```bash
# 의존성 설치
npm install

# 개발 서버 실행
npm run dev

# 브라우저에서 열기
# http://localhost:3000
```

### 빌드 및 배포

```bash
# 프로덕션 빌드
npm run build

# 프로덕션 서버 실행
npm start

# 타입 체크
npm run type-check
```

## 📁 프로젝트 구조

```
website/
├── src/
│   ├── app/              # Next.js app directory
│   │   ├── layout.tsx    # 루트 레이아웃
│   │   └── page.tsx      # 메인 페이지
│   ├── components/       # React 컴포넌트
│   │   ├── Navigation.tsx
│   │   ├── Hero.tsx
│   │   ├── About.tsx
│   │   ├── Services.tsx
│   │   ├── Process.tsx
│   │   ├── Contact.tsx
│   │   └── Footer.tsx
│   ├── lib/              # 유틸리티 및 상수
│   │   ├── i18n.ts       # 다국어 번역
│   │   └── constants.ts  # 상수 정의
│   └── styles/           # 글로벌 스타일
│       └── globals.css
├── docs/                 # PDCA 문서
│   ├── 01-plan/          # 계획
│   ├── 02-design/        # 설계
│   ├── 03-analysis/      # 분석
│   └── 04-report/        # 보고
├── public/               # 정적 파일
├── package.json
├── tsconfig.json
├── tailwind.config.js
├── next.config.js
└── README.md
```

## 🎨 기술 스택

- **Framework**: Next.js 14+
- **Language**: TypeScript
- **Styling**: Tailwind CSS 3.4+
- **Runtime**: Node.js 18+

## 🌐 다국어 지원

현재 지원 언어:
- 🇰🇷 한국어 (ko) - 기본
- 🇺🇸 영어 (en)
- 🇯🇵 일본어 (ja)

번역은 `src/lib/i18n.ts`에서 관리됩니다.

## 📄 페이지 구조

### 메인페이지 (/)
- Hero 섹션 (배경 애니메이션, CTA)
- About 섹션 (비전, 미션, 가치)
- Services 섹션 (4대 서비스)
- Solutions 섹션 (7개 영역별 솔루션)
- Process 섹션 (5단계 프로세스)
- Contact 섹션 (문의 양식)

### 추가 페이지 (예정)
- /insights - ZT Insights
- /services/consulting - 컨설팅 상세
- /services/implementation - 구축 상세
- /services/operation - 운영 상세
- /services/research - 연구 상세

## 🎯 주요 기능

✅ 반응형 디자인 (모바일-우선 접근)  
✅ 다크 테마 (기본)  
✅ 다국어 지원  
✅ SEO 최적화  
✅ 성능 최적화 (Next.js Image, SSR/SSG)  
✅ 접근성 (Semantic HTML, ARIA)  
✅ 애니메이션 효과  

## 🛠️ 개발 가이드

### 컴포넌트 추가

```typescript
'use client';
import { getTranslation } from '@/lib/i18n';

interface MyComponentProps {
  locale: string;
}

export const MyComponent = ({ locale }: MyComponentProps) => {
  const t = (key: string) => getTranslation(locale, key);
  
  return (
    <section className="py-24">
      {/* Content */}
    </section>
  );
};
```

### 번역 추가

`src/lib/i18n.ts`에서:

```typescript
export const translations = {
  ko: {
    my_key: '한국어 텍스트',
  },
  en: {
    my_key: 'English text',
  },
  ja: {
    my_key: '日本語テキスト',
  },
};
```

### 스타일 커스터마이징

`tailwind.config.js`에서 테마 확장:

```javascript
theme: {
  extend: {
    colors: {
      'custom-color': '#fff',
    },
  },
}
```

## 📊 성능 지표

- Lighthouse Score: 90+ (목표)
- Core Web Vitals: 최적화 목표
- 초기 로딩 시간: < 2초
- TTL (Time to Interactive): < 3초

## 🐛 알려진 문제

현재 없음

## 📝 PDCA 문서

- [01-plan](docs/01-plan/website.plan.md) - 프로젝트 계획
- [02-design](docs/02-design/website.design.md) - 상세 설계
- 03-analysis - (예정)
- 04-report - (예정)

## 🤝 기여 가이드

1. 브랜치 생성: `git checkout -b feature/my-feature`
2. 커밋: `git commit -m 'feat: add my feature'`
3. 푸시: `git push origin feature/my-feature`
4. PR 생성

## 📄 라이선스

Apache 2.0 License

## 📞 연락처

- Email: contact@zerotrustlab.com
- Phone: 02-1234-5678
- Address: 서울특별시 강남구 테헤란로 123, 제로트러스트타워 10층

---

**Last Updated**: 2026-02-11  
**Version**: 2.0.0
