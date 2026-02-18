// src/lib/constants.ts - 애플리케이션 전역 상수 정의

// 사이트 이름
export const SITE_NAME = 'ZeroTrust Lab';

// 사이트 설명
export const SITE_DESCRIPTION = 'ZeroTrust Lab - 금융권 제로 트러스트 아키텍처 전문 연구소';

// 사이트 URL
export const SITE_URL = 'https://zerotrustlab.com';

// 제공하는 서비스 목록들
export const SERVICES = [
  {
    // 컨설팅 서비스
    id: 'consulting',
    titleKey: 'title_consulting',
    descKey: 'service_consult_desc',
    icon: '✓',
    gradient: 'from-purple-500 to-pink-500',
    features: ['service_feat_consult_1', 'service_feat_consult_2', 'service_feat_consult_3'],
  },
  {
    // 구현 서비스 (주요 서비스)
    id: 'implementation',
    titleKey: 'title_implementation',
    descKey: 'service_impl_desc',
    icon: '⬜',
    gradient: 'from-pink-500 to-red-500',
    featured: true,
    features: ['service_feat_impl_1', 'service_feat_impl_2', 'service_feat_impl_3'],
  },
  {
    // 운영 서비스
    id: 'operation',
    titleKey: 'title_operation',
    descKey: 'service_oper_desc',
    icon: '⏱',
    gradient: 'from-blue-500 to-cyan-500',
    features: ['service_feat_oper_1', 'service_feat_oper_2', 'service_feat_oper_3'],
  },
  {
    // 조사/연구 서비스
    id: 'research',
    titleKey: 'title_research',
    descKey: 'service_rd_desc',
    icon: '🏠',
    gradient: 'from-orange-500 to-yellow-500',
    features: ['service_feat_research_1', 'service_feat_research_2', 'service_feat_research_3'],
  },
];

// 제로트러스트 솔루션 카테고리별 탭 목록
export const SOLUTIONS = [
  // 신원 확인 (Identity & Access Management)
  { id: 'identity', label: 'Identity', labelKey: 'tab_identity' },
  // 디바이스 관리 (Device Management)
  { id: 'device', label: 'Device', labelKey: 'tab_device' },
  // 네트워크 보안 (Network Security)
  { id: 'network', label: 'Network', labelKey: 'tab_network' },
  // 애플리케이션 보안 (Application Security)
  { id: 'application', label: 'Application', labelKey: 'tab_application' },
  // 데이터 보호 (Data Protection)
  { id: 'data', label: 'Data', labelKey: 'tab_data' },
  // 가시성 및 모니터링 (Visibility & Monitoring)
  { id: 'visibility', label: 'Visibility', labelKey: 'tab_visibility' },
  // 자동화 (Automation)
  { id: 'automation', label: 'Automation', labelKey: 'tab_automation' },
];

// 프로젝트 진행 단계 (5단계 프로세스)
export const PROCESS_STEPS = [
  // 1단계
  { step: 1, titleKey: 'proc_step1_title', descKey: 'proc_step1_desc' },
  // 2단계
  { step: 2, titleKey: 'proc_step2_title', descKey: 'proc_step2_desc' },
  // 3단계
  { step: 3, titleKey: 'proc_step3_title', descKey: 'proc_step3_desc' },
  // 4단계
  { step: 4, titleKey: 'proc_step4_title', descKey: 'proc_step4_desc' },
  // 5단계
  { step: 5, titleKey: 'proc_step5_title', descKey: 'proc_step5_desc' },
];

// 지원하는 언어 목록 (한국어, 영어, 일본어)
export const LOCALES = ['ko', 'en', 'ja'];

// 기본 언어 설정 (한국어)
export const DEFAULT_LOCALE = 'ko';
