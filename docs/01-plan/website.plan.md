# ZeroTrust Lab Website - PDCA 01 Plan

**Phase**: Plan (계획)  
**Status**: In Progress  
**Last Updated**: 2026-02-11  
**Goal**: ZeroTrust Lab 웹사이트 재구성 - Next.js + Tailwind CSS + PDCA Integration

## 프로젝트 개요

### 목표
- 기존 정적 HTML 웹사이트를 Next.js로 현대화
- bkit의 best practices 적용
- PDCA 메서드론 통합
- 다국어 지원 (KO, EN, JA)

### 주요 요구사항

1. **기술 스택**
   - Framework: Next.js 14+
   - Styling: Tailwind CSS
   - Language: TypeScript
   - i18n: 다국어 지원
   - SSR/SSG: 성능 최적화

2. **콘텐츠 유지**
   - 모든 기존 페이지 및 섹션 보존
   - 라우팅 구조 개선
   - SEO 최적화

3. **개선 사항**
   - 컴포넌트 기반 아키텍처
   - 성능 최적화
   - 모바일 반응형 디자인
   - 접근성 (A11y) 향상

## 구조 분석

### 기존 웹사이트 페이지
- `index.html` - 메인 페이지 (Hero, About, Services, Solutions, Process, Contact)
- `insights.html` - ZT Insights 페이지 (뉴스, 논문)
- `services-consulting.html` - 컨설팅 서비스 상세
- `services-implementation.html` - 구축 서비스 상세
- `services-operation.html` - 운영 서비스 상세
- `services-research.html` - 연구 서비스 상세

### 주요 섹션
1. **Navigation** - 글로벌 네비게이션 + 언어 선택
2. **Hero** - 메인 비주얼 (배경 애니메이션, CTA 버튼)
3. **About** - 회사 소개 (비전, 미션, 가치)
4. **Services** - 4대 서비스 (컨설팅, 구축, 운영, 연구)
5. **Solutions** - 7개 영역별 솔루션 (탭 기반)
6. **Process** - 5단계 프로세스 (타임라인)
7. **Contact** - 문의 양식 + 회사 정보
8. **Footer** - 푸터

## 프로젝트 구조 설계

```
website/
├── src/
│   ├── app/
│   │   ├── layout.tsx
│   │   ├── page.tsx
│   │   ├── [locale]/
│   │   │   └── page.tsx (i18n)
│   │   ├── services/
│   │   │   ├── consulting/page.tsx
│   │   │   ├── implementation/page.tsx
│   │   │   ├── operation/page.tsx
│   │   │   └── research/page.tsx
│   │   ├── insights/page.tsx
│   │   └── api/ (Contact API)
│   ├── components/
│   │   ├── Navigation.tsx
│   │   ├── Hero.tsx
│   │   ├── About.tsx
│   │   ├── Services.tsx
│   │   ├── Solutions.tsx
│   │   ├── Process.tsx
│   │   ├── Contact.tsx
│   │   ├── Footer.tsx
│   │   └── [...components]/
│   ├── lib/
│   │   ├── i18n.ts (번역)
│   │   ├── constants.ts (상수)
│   │   └── utils.ts (유틸리티)
│   └── styles/
│       └── globals.css
├── public/
│   ├── images/
│   └── assets/
├── docs/
│   ├── 01-plan/ ← 계획 (이 문서)
│   ├── 02-design/ ← 설계
│   ├── 03-analysis/ ← 분석
│   └── 04-report/ ← 보고
├── package.json
├── tsconfig.json
├── tailwind.config.js
├── next.config.js
└── README.md
```

## 구현 계획

### Phase 1: 기본 구조 설정 (완료)
- [x] Next.js 프로젝트 초기화
- [x] TypeScript 설정
- [x] Tailwind CSS 설정
- [x] 기본 레이아웃 생성
- [x] 다국어 i18n 설정

### Phase 2: 핵심 컴포넌트 개발 (진행 중)
- [x] Navigation 컴포넌트
- [x] Hero 섹션
- [x] About 섹션
- [x] Services 섹션
- [x] Process 섹션
- [x] Contact 섹션
- [x] Footer 컴포넌트
- [ ] Solutions 탭 섹션
- [ ] Insights 페이지

### Phase 3: 고급 기능 (예정)
- [ ] 다국어 라우팅 구현
- [ ] 상세 페이지 구현
- [ ] Contact 폼 API
- [ ] 이미지 최적화
- [ ] SEO 메타데이터
- [ ] 애널리틱스 통합

### Phase 4: 최적화 및 배포 (예정)
- [ ] 성능 테스트
- [ ] 접근성 점검
- [ ] 모바일 반응형 테스트
- [ ] 빌드 최적화
- [ ] 배포 설정

## 기술 결정 사항

### 언어 지원
- 한국어 (ko) - 기본
- 영어 (en)
- 일본어 (ja)

### 디자인 시스템
- 색상: 자색 그래디언트 (Primary), 핑크 그래디언트 (Secondary)
- 다크 테마 기본 제공
- 그라디언트 배경 오브 애니메이션
- 반응형 12-컬럼 그리드

### 성능 고려사항
- Image 최적화 (Next.js Image 컴포넌트)
- 코드 분할 (Dynamic imports)
- 캐싱 전략
- CDN 배포 준비

## 의존성

### 핵심
- next 14+
- react 18+
- tailwindcss 3.4+

### 선택 사항
- next-intl (다국어 지원 강화)
- react-hook-form (폼 처리)
- swr (API 데이터 페칭)

## 성공 기준

1. ✅ 모든 기존 페이지 기능 유지
2. ✅ Next.js Best practices 적용
3. ✅ 다국어 지원 구현
4. ✅ 모바일 반응형 완벽 지원
5. ✅ Lighthouse 점수 90+ 달성
6. ✅ PDCA 문서 완성

## 다음 단계

→ **02-design**: 상세 설계 및 컴포넌트 스펙 정의
