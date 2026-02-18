# ZeroTrust Lab Website - PDCA 02 Design

**Phase**: Design (설계)  
**Status**: In Progress  
**Last Updated**: 2026-02-11  

## 컴포넌트 설계

### 1. Navigation 컴포넌트

```typescript
Props:
- locale: string (현재 언어)

Features:
- Fixed header with blur backdrop
- Desktop menu (7개 항목)
- Mobile responsive hamburger menu
- Language switcher (KO, EN, JA)
- Logo with gradient
```

### 2. Hero 섹션

```typescript
Props:
- locale: string

Features:
- 배경 애니메이션 (3개 orb)
- 메인 타이틀 + 서브타이틀
- 2개 CTA 버튼
- 3개 통계 카드 (프로젝트, 가용성, 모니터링)
- 우측 실드 애니메이션 (데스크톱)
- Fade-in 애니메이션
```

### 3. About 섹션

```typescript
Props:
- locale: string

Features:
- 3개 카드 (비전, 미션, 가치)
- 아이콘 + 제목 + 설명
- Hover 이펙트 (스케일, 그림자)
```

### 4. Services 섹션

```typescript
Props:
- locale: string

Features:
- 4개 서비스 카드 (격자 레이아웃)
- Featured 카드 강조 (implementation)
- 아이콘 + 제목 + 설명
- 상세보기 링크
- Responsive: 2x2 (데스크톱), 1x4 (모바일)
```

### 5. Solutions 섹션

```typescript
Props:
- locale: string

Status: Planning
- 7개 탭 (신원, 디바이스, 네트워크, 애플리케이션, 데이터, 가시성, 자동화)
- 각 탭별 상세 내용 (제목, 설명, 2개 기술 항목)
```

### 6. Process 섹션

```typescript
Props:
- locale: string

Features:
- 5단계 프로세스 타임라인
- 각 단계: 번호 + 제목 + 설명 + 4개 항목 리스트
- 단계 간 연결선 (대시)
- Responsive: 세로 배열
```

### 7. Contact 섹션

```typescript
Props:
- locale: string

Features:
- 좌측: 회사 정보 (주소, 전화, 이메일, 운영 시간)
- 우측: 문의 폼
  - 회사명 (필수)
  - 담당자명 (필수)
  - 직책 (선택)
  - 이메일 (필수)
  - 연락처 (필수)
  - 관심 서비스 (필수, 드롭다운)
  - 메시지 (필수)
  - 제출 버튼
- 성공 메시지 표시
```

### 8. Footer

```typescript
Props:
- locale: string

Features:
- 4컬럼 레이아웃 (브랜드, 서비스, 회사, 연락처)
- 저작권 표시
- 개인정보/이용약관 링크
```

## 스타일 시스템

### 색상 정의

```css
--primary-gradient: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
--secondary-gradient: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
--accent-gradient: linear-gradient(135deg, #4facfe 0%, #00f2fe 100%);

--dark-bg: #0a0e27;
--dark-card: #1a1f3a;
--dark-hover: #252b4a;
--text-primary: #ffffff;
--text-secondary: #a0aec0;
--text-muted: #718096;
```

### 반응형 breakpoints

```
- sm: 640px
- md: 768px
- lg: 1024px
- xl: 1280px
- 2xl: 1536px
```

### Spacing system

```
xs: 0.5rem (8px)
sm: 1rem (16px)
md: 1.5rem (24px)
lg: 2rem (32px)
xl: 3rem (48px)
2xl: 4rem (64px)
```

## 레이아웃 구조

### 메인 페이지 레이아웃

```
┌─────────────────────────────────────┐
│         Navigation (Fixed)           │
├─────────────────────────────────────┤
│                                     │
│  Hero Section (Full height)         │
│  - Background orbs animation        │
│  - Content + CTA                    │
│  - Stats                            │
│                                     │
├─────────────────────────────────────┤
│  About (bg gradient)                │
│  - 3 cards                          │
├─────────────────────────────────────┤
│  Services                           │
│  - 4 cards grid                     │
├─────────────────────────────────────┤
│  Solutions (Tabs)                   │
│  - 7 tabs                           │
├─────────────────────────────────────┤
│  Process (bg gradient)              │
│  - 5 step timeline                  │
├─────────────────────────────────────┤
│  Contact                            │
│  - Info + Form                      │
├─────────────────────────────────────┤
│  Footer                             │
└─────────────────────────────────────┘
```

## 애니메이션 정의

```css
Transitions:
- fast: 0.2s ease
- normal: 0.3s ease
- slow: 0.5s ease

Animations:
- fadeIn: 0s → 1s (opacity + translateY)
- slideUp: 0s → 0.8s (translateY + opacity)
- pulse: 3s infinite
- hover scale: 1 → 1.05
```

## 타입 정의

```typescript
// Locale type
type Locale = 'ko' | 'en' | 'ja';

// Service interface
interface Service {
  id: string;
  titleKey: string;
  descKey: string;
  icon: string;
  featured?: boolean;
}

// Solution interface
interface Solution {
  id: string;
  label: string;
  labelKey: string;
}

// Translation interface
interface Translations {
  [key: string]: {
    [key: string]: string;
  };
}
```

## 다음 단계

→ **03-analysis**: 구현 검증 및 분석
