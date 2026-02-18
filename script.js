/**
 * script.js - Optimized & Secure Script for ZeroTrust Lab
 * 
 * Features:
 * - Performance: Throttling for scroll events, IntersectionObserver for animations.
 * - Security: XSS protection (textContent), CSP compliance, input sanitization.
 * - Reliability: Error handling, passive event listeners.
 * - NotebookLM Integration: Dynamic Insights and Visualization simulation.
 * - Multi-language (i18n): Support for KR, EN, JP.
 */

(function () {
    'use strict';

    // ===== Multi-language (i18n) Support =====
    const translations = {
        ko: {
            // Navbar
            nav_home: '홈',
            nav_about: '회사소개',
            nav_services: '서비스',
            nav_solutions: '솔루션',
            nav_insights: 'ZT Insights',
            nav_process: '프로세스',
            nav_contact: '문의하기',
            page_title: 'ZeroTrust Lab - 금융권 제로 트러스트 아키텍처 전문 연구소',
            meta_desc: 'ZeroTrust Lab - 금융회사를 위한 제로 트러스트 아키텍처 전문 연구소. 컨설팅, 시스템 구축, 운영 지원까지 원스톱 서비스 제공',
            // Hero
            hero_badge: 'Never Trust, Always Verify',
            hero_title: '금융권 제로 트러스트 아키텍처의 시작',
            hero_subtitle: '금융회사를 위한 제로 트러스트 아키텍처 연구, 컨설팅, 구축 및 운영 지원<br>차세대 보안 패러다임으로 디지털 전환을 안전하게 실현합니다',
            btn_consult: '무료 상담 신청',
            btn_more: '서비스 알아보기',
            // Page Titles
            title_consulting: '보안 컨설팅',
            title_implementation: '시스템 구축',
            title_operation: '운영 지원',
            title_research: '연구 개발',
            title_insights: 'ZT Insights',
            insights_subtitle: '노트북LM이 분석한 최신 제로 트러스트 글로벌 트렌드 및 학술 자료',
            news_title: 'Latest & Global News',
            news_subtitle: '국내외 주요 제로 트러스트 도입 사례 및 정책 동향',
            paper_title: 'Research & Whitepapers',
            paper_subtitle: '심도 있는 기술 분석 및 학술적 연구 성과',
            // Section Titles
            section_about_title: '회사 소개',
            section_about_subtitle: '금융권 최고의 제로 트러스트 보안 전문 기업',
            section_services_title: '서비스',
            section_services_subtitle: '컨설팅부터 운영까지, 원스톱 제로 트러스트 서비스',
            section_solutions_title: '솔루션',
            section_solutions_subtitle: '금융권에 최적화된 제로 트러스트 보안 솔루션',
            section_process_title: '프로세스',
            section_process_subtitle: '체계적이고 검증된 제로 트러스트 도입 절차',
            section_contact_title: '문의하기',
            section_contact_subtitle: '제로 트러스트 아키텍처 도입을 위한 첫 걸음을 시작하세요',
            // About Detail
            about_vision_title: '우리의 비전',
            about_vision_desc: '금융권 제로 트러스트 아키텍처의 선도 기업으로서, 안전하고 신뢰할 수 있는 디지털 금융 환경을 구축합니다.',
            about_mission_title: '우리의 미션',
            about_mission_desc: '최신 보안 기술과 금융권 전문성을 결합하여 고객의 디지털 전환을 안전하게 지원합니다.',
            about_value_title: '핵심 가치',
            about_value_desc: '전문성, 신뢰성, 혁신성을 바탕으로 고객 중심의 맞춤형 보안 솔루션을 제공합니다.',
            // Service Features
            feat_maturity_eval: '보안 성숙도 평가',
            feat_risk_anal: '위험 분석 및 평가',
            feat_compl_anal: '컴플라이언스 분석',
            feat_arch_design: '아키텍처 설계',
            feat_iam_pam: 'IAM/PAM 구축',
            feat_ztna_impl: 'ZTNA 구현',
            feat_micro_seg: '마이크로 세그멘테이션',
            feat_siem_soar: 'SIEM/SOAR 통합',
            feat_soc_oper: '24/7 SOC 운영',
            feat_threat_resp: '위협 탐지 및 대응',
            feat_perf_mon: '성능 모니터링',
            feat_reg_audit: '정기 점검 및 개선',
            feat_zt_research: '제로 트러스트 연구',
            feat_sec_tech: '보안 기술 개발',
            feat_auto_tools: '자동화 도구 개발',
            feat_whitepaper: '백서 및 가이드',
            btn_view_detail: '자세히 보기 →',
            badge_popular: '인기',
            // Service Detail
            service_consult_desc: '현황 분석, Gap 분석, 제로 트러스트 전략 수립 및 로드맵 설계',
            service_impl_desc: '제로 트러스트 인프라 구축, 보안 솔루션 통합 및 구현',
            service_oper_desc: '24/7 보안 모니터링, 인시던트 대응 및 지속적인 개선',
            service_rd_desc: '최신 보안 기술 연구, 금융권 특화 솔루션 개발',
            // Solutions Detail
            sol_id_title: '신원 관리 (Identity)',
            sol_id_desc: '모든 접근은 강력한 인증을 거쳐야 합니다. 사용자, 디바이스, 애플리케이션의 신원을 중심으로 보안 정책을 수립합니다.',
            sol_id_tech1_title: 'IAM (Identity and Access Management)',
            sol_id_tech1_desc: 'Okta, Azure AD, Ping Identity, ForgeRock',
            sol_id_tech1_li1: 'Single Sign-On (SSO)',
            sol_id_tech1_li2: 'Multi-Factor Authentication (MFA)',
            sol_id_tech1_li3: '역할 기반 접근 제어 (RBAC)',
            sol_id_tech2_title: 'PAM (Privileged Access Management)',
            sol_id_tech2_desc: 'CyberArk, BeyondTrust, HashiCorp Vault',
            sol_id_tech2_li1: '특권 계정 관리',
            sol_id_tech2_li2: '세션 모니터링 및 녹화',
            sol_id_tech2_li3: 'Just-In-Time 권한 부여',
            sol_net_title: '네트워크 보안 (Network)',
            sol_net_desc: '네트워크 위치에 관계없이 보안 정책을 적용하고, 마이크로 세그멘테이션으로 측면 이동을 차단합니다.',
            tab_identity: '신원 관리',
            tab_device: '디바이스',
            tab_network: '네트워크',
            tab_application: '애플리케이션',
            sol_dev_title: '디바이스 보안 (Devices)',
            sol_dev_desc: '모든 디바이스의 보안 상태를 지속적으로 평가하고, 비인가 또는 취약한 디바이스의 접근을 차단합니다.',
            sol_dev_tech1_title: 'EDR/XDR',
            sol_dev_tech1_desc: 'CrowdStrike Falcon, SentinelOne, Cortex XDR',
            sol_dev_tech1_li1: '실시간 위협 탐지 및 대응',
            sol_dev_tech1_li2: '행위 기반 분석',
            sol_dev_tech1_li3: '자동 격리 및 복구',
            sol_dev_tech2_title: 'MDM/UEM',
            sol_dev_tech2_desc: 'VMware Workspace ONE, Microsoft Intune',
            sol_dev_tech2_li1: '디바이스 등록 및 관리',
            sol_dev_tech2_li2: '정책 배포 및 강제',
            sol_dev_tech2_li3: '원격 초기화',
            sol_net_title: '네트워크 보안 (Network)',
            sol_net_desc: '네트워크 위치에 관계없이 보안 정책을 적용하고, 마이크로 세그멘테이션으로 측면 이동을 차단합니다.',
            sol_net_tech1_title: 'ZTNA (Zero Trust Network Access)',
            sol_net_tech1_desc: 'Zscaler, Palo Alto Prisma Access, Cloudflare',
            sol_net_tech1_li1: '애플리케이션 레벨 접근 제어',
            sol_net_tech1_li2: 'VPN 대체',
            sol_net_tech1_li3: '컨텍스트 기반 접근 정책',
            sol_net_tech2_title: '마이크로 세그멘테이션',
            sol_net_tech2_desc: 'VMware NSX, Cisco ACI, Illumio',
            sol_net_tech2_li1: '워크로드 간 트래픽 제어',
            sol_net_tech2_li2: '동-서 트래픽 가시성',
            sol_net_tech2_li3: '정책 기반 세그멘테이션',
            sol_app_title: '애플리케이션 보안 (Application)',
            sol_app_desc: '애플리케이션 레벨에서 보안 정책을 적용하고, 마이크로서비스 간 통신을 보호합니다.',
            sol_app_tech1_title: 'API 게이트웨이 및 보안',
            sol_app_tech1_desc: 'Kong Gateway, Apigee, AWS API Gateway',
            sol_app_tech1_li1: 'API 인증 및 인가',
            sol_app_tech1_li2: 'Rate Limiting',
            sol_app_tech1_li3: 'API 위협 탐지',
            sol_app_tech2_title: 'WAF (Web Application Firewall)',
            sol_app_tech2_desc: 'Cloudflare WAF, AWS WAF, F5 Advanced WAF',
            sol_app_tech2_li1: 'OWASP Top 10 방어',
            sol_app_tech2_li2: 'DDoS 방어',
            sol_app_tech2_li3: 'Bot 관리',
            sol_data_title: '데이터 보안 (Data)',
            sol_data_desc: '데이터 중심 보안으로 데이터 분류 및 라이프사이클을 관리합니다.',
            sol_data_tech1_title: 'DLP (Data Loss Prevention)',
            sol_data_tech1_desc: 'Symantec DLP, McAfee DLP, Forcepoint',
            sol_data_tech1_li1: '데이터 검색 및 분류',
            sol_data_tech1_li2: '데이터 유출 탐지 및 차단',
            sol_data_tech1_li3: '정책 기반 암호화',
            sol_data_tech2_title: '데이터 암호화',
            sol_data_tech2_desc: 'Thales CipherTrust, AWS KMS, Azure Key Vault',
            sol_data_tech2_li1: '저장 데이터 암호화',
            sol_data_tech2_li2: '전송 데이터 암호화',
            sol_data_tech2_li3: '키 관리',
            sol_vis_title: '가시성 및 분석 (Visibility & Analytics)',
            sol_vis_desc: '모든 활동에 대한 실시간 가시성을 확보하고, 이상 행위를 탐지합니다.',
            sol_vis_tech1_title: 'SIEM',
            sol_vis_tech1_desc: 'Splunk, IBM QRadar, Microsoft Sentinel',
            sol_vis_tech1_li1: '로그 수집 및 정규화',
            sol_vis_tech1_li2: '실시간 상관 분석',
            sol_vis_tech1_li3: '위협 탐지 룰',
            sol_vis_tech2_title: 'UEBA',
            sol_vis_tech2_desc: 'Exabeam, Securonix, Gurucul',
            sol_vis_tech2_li1: '기준선 행위 분석',
            sol_vis_tech2_li2: '이상 행위 탐지',
            sol_vis_tech2_li3: '내부자 위협 탐지',
            sol_auto_title: '자동화 및 오케스트레이션 (Automation)',
            sol_auto_desc: '보안 정책의 자동화된 적용과 인시던트 대응 자동화를 실현합니다.',
            sol_auto_tech1_title: 'SOAR',
            sol_auto_tech1_desc: 'Palo Alto XSOAR, Splunk Phantom, IBM Resilient',
            sol_auto_tech1_li1: '플레이북 자동화',
            sol_auto_tech1_li2: '인시던트 대응 오케스트레이션',
            sol_auto_tech1_li3: '위협 인텔리전스 통합',
            sol_auto_tech2_title: 'DevSecOps',
            sol_auto_tech2_desc: 'GitLab CI/CD, Jenkins, GitHub Actions',
            sol_auto_tech2_li1: '자동화된 보안 테스팅',
            sol_auto_tech2_li2: '컨테이너 이미지 스캔',
            sol_auto_tech2_li3: '정책 기반 배포',
            tab_data: '데이터',
            tab_visibility: '가시성',
            tab_automation: '자동화',
            // Process Detail
            proc_step1_title: '현황 분석 및 평가',
            proc_step1_desc: '현황 조사 및 보안 성숙도 평가를 통한 Gap 분석',
            proc_step2_title: '전략 수립 및 설계',
            proc_step2_desc: '목표 아키텍처 설계 및 구현 로드맵 수립',
            proc_step3_title: '구축 및 구현',
            proc_step3_desc: '단계적 솔루션 도입 및 아키텍처 구현',
            proc_step4_title: '운영 이관 및 안정화',
            proc_step4_desc: '운영 안정화 지원 및 전문팀 이관',
            proc_step5_title: '지속적 개선',
            proc_step5_desc: '보안 정책 최적화 및 정기 기술 업데이트',
            proc_step1_li1: '현황 조사 (As-Is Analysis)',
            proc_step1_li2: '보안 성숙도 평가',
            proc_step1_li3: 'Gap 분석 및 위험 평가',
            proc_step1_li4: '컴플라이언스 분석',
            proc_step2_li1: '제로 트러스트 전략 수립',
            proc_step2_li2: '목표 아키텍처 설계',
            proc_step2_li3: '솔루션 선정',
            proc_step2_li4: '구현 계획 수립',
            proc_step3_li1: '파일럿 구현',
            proc_step3_li2: '확대 적용',
            proc_step3_li3: '영역별 구현',
            proc_step3_li4: '통합 테스트',
            proc_step4_li1: '운영 이관',
            proc_step4_li2: '안정화 지원',
            proc_step4_li3: '성과 측정',
            proc_step4_li4: '운영팀 교육',
            proc_step5_li1: '정기 점검 및 평가',
            proc_step5_li2: '정책 및 프로세스 개선',
            proc_step5_li3: '기술 업데이트',
            proc_step5_li4: '교육 및 인식 제고',
            // Service Detail Page Contents
            consult_subtitle: '금융회사의 제로 트러스트 아키텍처 도입을 위한 전문 컨설팅',
            consult_overview_title: '제로 트러스트 보안 컨설팅이란?',
            impl_subtitle: '제로 트러스트 인프라 구축 및 보안 솔루션 통합 구현',
            impl_overview_title: '제로 트러스트 시스템 구축이란?',
            oper_subtitle: '24/7 빈틈없는 모니터링과 신속한 인시던트 대응',
            oper_overview_title: '지속 가능한 제로 트러스트 보안 운영',
            research_subtitle: '글로벌 선도 기술 연구와 금융권 최적화 가이드라인 개발',
            research_overview_title: '보안의 미래를 설계하는 제로 트러스트 연구소',
            // Stat Labels
            stat_consult_proj: '금융권 컨설팅 프로젝트',
            stat_cust_sat: '고객 만족도',
            stat_deliverables: '전문 산출물',
            stat_monitoring: '상시 모니터링',
            stat_resp_time: '평균 대응 시간',
            stat_whitepapers: '발행 백서',
            stat_patents: '보유 특허',
            // Hero Stats
            stat_projects: '금융권 프로젝트',
            stat_availability: '시스템 가용성',
            stat_security: '보안 모니터링',
            // Contact Detail
            contact_company_name: 'ZeroTrust Lab',
            contact_address_label: '주소',
            contact_address_val: '서울특별시 영등포구 여의대로 108',
            contact_phone_label: '전화',
            contact_email_label: '이메일',
            contact_hours_label: '운영 시간',
            contact_hours_val: '평일 09:00 - 18:00<br>주말 및 공휴일 휴무',
            // Form Detail
            form_company: '회사명 *',
            form_name: '담당자명 *',
            form_position: '직책',
            form_email: '이메일 *',
            form_phone: '연락처 *',
            form_service: '관심 서비스 *',
            form_select_placeholder: '선택하세요',
            form_opt_consulting: '보안 컨설팅',
            form_opt_implementation: '시스템 구축',
            form_opt_operation: '운영 지원',
            form_opt_research: '연구 개발',
            form_opt_all: '전체 서비스',
            form_message: '문의 내용 *',
            form_submit: '상담 신청하기',
            // Implementation Service Keys
            label_impl_areas: '구축 영역',
            subtitle_impl_areas: '제로 트러스트 7대 핵심 영역별 시스템 구축',
            impl_area1_title: '신원 및 접근 관리',
            impl_area1_desc: '모든 사용자와 디바이스의 신원을 중앙에서 관리하고, 강력한 인증 및 세밀한 권한 제어를 구현합니다.',
            impl_area2_title: '네트워크 보안',
            impl_area2_desc: 'VPN을 대체하는 ZTNA와 마이크로 세그멘테이션으로 네트워크 레벨의 제로 트러스트를 실현합니다.',
            impl_area3_title: '엔드포인트 보안',
            impl_area3_desc: '모든 디바이스의 보안 상태를 실시간으로 평가하고, 위협을 즉시 탐지하여 대응합니다.',
            impl_area4_title: '가시성 및 분석',
            impl_area4_desc: '모든 보안 이벤트를 통합 수집하고 분석하여 실시간 위협 탐지 및 대응 체계를 구축합니다.',
            label_impl_process: '구축 프로세스',
            subtitle_impl_process: '체계적인 6단계 구축 방법론',
            impl_step1_title: '구축 계획 수립',
            duration_2_3w: '2-3주',
            impl_step1_desc: '컨설팅 결과를 바탕으로 상세 구축 계획을 수립하고, 프로젝트 관리 체계를 확립합니다.',
            impl_act_plan_title: '프로젝트 계획',
            impl_act_design_title: '기술 설계',
            impl_act_env_title: '환경 준비',
            impl_act_team_title: '팀 구성',
            impl_step2_title: '파일럿 구현',
            duration_4_6w: '4-6주',
            impl_step2_desc: '제한된 범위에서 파일럿을 구현하여 설계를 검증하고, 이슈를 사전에 식별합니다.',
            impl_step3_title: '인프라 구축',
            duration_6_10w: '6-10주',
            impl_step3_desc: '제로 트러스트 아키텍처의 기반이 되는 인프라를 구축합니다.',
            impl_step4_title: '솔루션 통합',
            duration_8_12w: '8-12주',
            impl_step4_desc: '각 보안 솔루션을 통합하고, 기존 시스템과 연동하여 통합 보안 체계를 완성합니다.',
            impl_step5_title: '전사 확대 적용',
            duration_8_16w: '8-16주',
            impl_step5_desc: '파일럿 검증을 완료한 시스템을 전사로 확대 적용합니다.',
            impl_step6_title: '테스트 및 검증',
            impl_step6_desc: '구축된 시스템의 기능, 성능, 보안을 종합적으로 테스트하고 검증합니다.',
            label_tech_stack: '주요 기술 스택',
            subtitle_tech_stack: '검증된 엔터프라이즈급 보안 솔루션',
            label_impl_cases: '구축 사례',
            subtitle_impl_cases: '금융권 제로 트러스트 구축 레퍼런스',
            cta_impl_title: '제로 트러스트 시스템 구축을 시작하세요',
            cta_impl_subtitle: 'ZeroTrust Lab의 전문 엔지니어가 귀사의 보안 인프라를 구축합니다',
            // Operation Service Keys
            label_oper_models: '주요 운영 모델',
            subtitle_oper_models: '고객사 환경에 최적화된 유연한 운영 지원',
            oper_model1_title: '관제 센터(SOC) 운영',
            oper_model1_desc: '중앙 집중식 보안 운영 센터를 통해 전사 보안 이벤트를 통합 수집하고 실시간으로 위협을 분석합니다.',
            oper_model2_title: '인시던트 대응 (CERT)',
            oper_model2_desc: '보안 사고 발생 시 즉각적으로 대응팀을 투입하여 피해를 최소화하고 원인을 규명하여 재발을 방지합니다.',
            oper_model3_title: '보안 정책 및 설정 관리',
            oper_model3_desc: '제로 트러스트의 핵심인 IAM, ZTNA 정책을 비즈니스 변화에 맞춰 실시간으로 업데이트하고 관리합니다.',
            oper_model4_title: '정기 점검 및 보고',
            oper_model4_desc: '시스템 건전성을 정기적으로 점검하고, 보안 성숙도 변화 추이를 분석하여 경영진 보고를 지원합니다.',
            label_oper_process: '운영 프로세스',
            subtitle_oper_process: '지속적인 개선을 위한 운영 라이프사이클',
            oper_phase1_title: '상시 모니터링 및 분석',
            label_realtime: '실시간',
            oper_phase1_desc: '모든 엔드포인트와 네트워크, 사용자 행위에 대한 데이터를 수집하고 이상 징후를 탐지합니다.',
            label_major_oper_deliverables: '주요 관리 산출물',
            oper_phase2_title: '위협 대응 및 해소',
            label_on_incident: '상황 발생 시',
            oper_phase2_desc: '탐지된 위협의 우선순위를 결정하고, 사전에 정의된 플레이북에 따라 자동/수동 대응을 실시합니다.',
            oper_phase3_title: '시스템 최적화 및 고도화',
            label_quarterly: '매 분기',
            oper_phase3_desc: '운영 중 식별된 비효율적인 정책을 수정하고, 보안 위협 트렌드를 반영하여 탐지 룰을 고도화합니다.',
            cta_oper_title: '완벽한 보안 운영, 전문가에게 맡기세요',
            cta_oper_subtitle: 'ZeroTrust Lab의 전문 운영팀이 365일 귀사의 인프라를 지킵니다',
            btn_oper_consult: '운영 상담 신청',
            // Research Service Keys
            label_res_areas: '핵심 연구 영역',
            subtitle_res_areas: '미래 보안 경쟁력을 위한 전략적 기술 확보',
            res_area1_title: '신기술 기술 검증 (PoC)',
            res_area1_desc: '글로벌 보안 벤더의 최신 솔루션을 금융 환경에서 테스트하고 최적의 조합을 찾아내어 기술 검증 보고서를 발행합니다.',
            res_area2_title: '글로벌 트렌드 분석',
            res_area2_desc: '매 분기별 글로벌 제로 트러스트 도입 동향과 최신 침해 사고 패턴을 분석하여 고객에게 정기 브리핑을 제공합니다.',
            res_area3_title: '오픈소스/자동화 도구 개발',
            res_area3_desc: '보안 운영의 효율성을 높이기 위한 맞춤형 자동화 스크립트와 오픈소스 기반 보안 도구를 독자 개발합니다.',
            res_area4_title: '가이드라인 및 표준 수립',
            res_area4_desc: '금융권의 특성을 반영한 제로 트러스트 아키텍처 설계 지침과 운영 가이드라인을 작성하여 표준화를 선도합니다.',
            label_res_results: '연구 성과물',
            subtitle_res_results: 'ZeroTrust Lab이 제공하는 전문 지식 자산',
            res_cat1_title: '기술 백서 및 리서치',
            res_cat2_title: '구현 가이드라인',
            cta_res_title: '신기술 도입이 고민되시나요?',
            cta_res_subtitle: 'ZeroTrust Lab의 연구 데이터와 전문가 인사이트를 통해 명확한 해답을 찾으세요',
            btn_res_consult: '리서치 상담 신청',
            // Insights Detail
            news_1_title: '[2025 리포트] 차세대 보안 \'철학\'에서 \'아키텍처\'로 완성되는 Zero Trust',
            news_1_desc: '국가망 보안체계(N2SF)와 가이드라인 2.0이 국내 보안 산업에 미치는 영향과 실제 구축 사례 분석.',
            news_2_title: '2025 제로 트러스트 시범사업 확대: 6개 컨소시엄 선정',
            news_2_desc: 'AI 클라우드 보안, 양자내성암호화(PQC) 등 차세대 보안 기술을 융합한 도입 시범사업 상세 줌인.',
            news_3_title: 'Zero Trust in Government: 2025 Market Trends',
            news_3_desc: '미국 국방부(DoD) 로드맵과 정부 기관의 제로 트러스트 프레임워크 채택 현황 및 AI의 역할.',
            paper_1_title: 'Redefining Security Paradigms in the Digital Age',
            paper_1_desc: 'DALL-E 및 AI 기술이 결합된 커넥티드 차량 내의 신기술 적용과 제로 트러스트 원칙의 실증적 연구.',
            paper_2_title: 'Benefits of ZT Architecture: 2025 Complete Guide',
            paper_2_desc: '평균 17.4%의 연성장률을 기록하는 제로 트러스트 시장 규모와 운영 효율성/비용 절감 효과 분석 가이드.',
            btn_view_more: '자세히 보기 ➔',
            btn_read_paper: '원문 읽기 ➔',
            // Tags
            tag_global_trend: '글로벌 트렌드',
            tag_research_paper: '연구 논문',
            tag_whitepaper: '백서',
            tag_whitepaper_small: 'Whitepaper',
            btn_read_original: '원문 읽기 ➔',
            // Footer
            footer_desc: 'ZeroTrust Lab은 금융보안을 넘어 디지털 신뢰 사회를 선도하는 제로 트러스트 아키텍처 전문 연구소입니다.',
            footer_services: '서비스',
            footer_company: '회사',
            footer_contact: '문의',
            footer_logo_text: 'ZeroTrust Lab',
            footer_privacy: '개인정보처리방침',
            footer_terms: '이용약관',
            footer_address: '108, Yeoui-daero, Yeongdeungpo-gu, Seoul, Republic of Korea',
            copyright: '&copy; 2026 ZeroTrust Lab. All rights reserved.',
            // Messages
            msg_fill_required: '必須項目をすべて入力してください。',
            msg_submit_success: 'お問い合わせを受け付けました。まもなくご連絡いたします。',
            msg_server_error: 'サーバーエラーが発生しました。',
            modal_sample_title: '成果物サンプル',
            modal_confirm: '確認',
            modal_default_template: '組織の標準テンプレートサンプルです。<br><br> ZeroTrust Labは、金融セキュリティガイドラインおよび国際標準に準拠した専門的な成果物を保証します。',
            consult_benefits_title: 'コンサルティング期待効果',
            consult_benefits_subtitle: 'ゼロトラスト導入によって得られる価値',
            consult_detail_title: 'コンサルティングサービス詳細',
            consult_detail_subtitle: '体系的かつ専門的な4段階のコンサルティングプロセス',
            label_major_activities: '主要な活動',
            activity_interview_title: 'インタビューとワークショップ',
            activity_interview_li1: '経営層インタビュー (ビジネス目標)',
            activity_interview_li2: 'IT部門インタビュー (インフラ、アプリ)',
            activity_interview_li3: 'セキュリティ部門インタビュー (ポリシー)',
            activity_interview_li4: 'ユーザーインタビュー (業務プロセス)',
            activity_docs_title: 'ドキュメントレビュー',
            activity_docs_li1: 'ITアーキテクチャ定義書',
            activity_docs_li2: 'ネットワーク構成図',
            activity_docs_li3: 'セキュリティ規定・手順書',
            activity_docs_li4: 'コンプライアンス関連文書',
            activity_tech_env_title: '技術環境の調査',
            activity_tech_env_li1: 'ネットワークトポロジ分析',
            activity_tech_env_li2: 'アプリケーション目録',
            activity_tech_env_li3: 'データフロー分析',
            activity_tech_env_li4: '既存ソリューション現状',
            activity_user_dev_title: 'ユーザーとデバイス',
            activity_user_dev_li1: 'ユーザーアカウント分析',
            activity_user_dev_li2: 'デバイスインベントリ',
            activity_user_dev_li3: 'アクセスパターン分析',
            activity_user_dev_li4: 'BYOD利用状況',
            label_eval_areas: '評価領域',
            eval_id_li1: 'MFA適用範囲',
            eval_id_li2: 'IAMソリューション成熟度',
            eval_id_li3: '特権ID管理 (PAM)',
            eval_id_li4: 'SSO実装状況',
            eval_id_li5: 'アイデンティティガバナンス',
            eval_dev_li1: 'エンドポイントセキュリティ',
            eval_dev_li2: 'デバイス管理 (MDM)',
            eval_dev_li3: 'ポスチャ評価',
            eval_dev_li4: 'BYODポリシー',
            eval_dev_li5: 'デバイス信頼評価',
            eval_net_li1: 'ネットワークセグメンテーション',
            eval_net_li2: 'リモートアクセス方式',
            eval_net_li3: 'ファイアウォールポリシー',
            eval_net_li4: 'ネットワーク・モニタリング',
            eval_net_li5: 'マイクロセグメンテーション',
            eval_app_li1: 'セキュリティテスト',
            eval_app_li2: 'APIセキュリティ',
            eval_app_li3: 'WAF導入状況',
            eval_app_li4: 'DevSecOps成熟度',
            eval_app_li5: 'マイクロサービスセキュリティ',
            eval_data_li1: 'データ分類体系',
            eval_data_li2: '暗号化適用範囲',
            eval_data_li3: 'DLPソリューション',
            eval_data_li4: 'データベースセキュリティ',
            eval_data_li5: 'キー管理',
            eval_vis_li1: 'SIEM構築状況',
            eval_vis_li2: 'ログ管理体制',
            eval_vis_li3: '脅威検知能力',
            eval_vis_li4: 'インシデント対応',
            eval_vis_li5: 'UEBAの適用',
            eval_auto_li1: 'セキュリティ自動化',
            eval_auto_li2: 'DevSecOpsプラクティス',
            eval_auto_li3: 'SOARの実装',
            eval_auto_li4: 'ポリシーの自動化',
            eval_auto_li5: 'IaCセキュリティ',
            label_maturity_levels: '成熟度レベル',
            maturity_l0_name: 'レベル 0: 未達',
            maturity_l0_desc: '該当領域のセキュリティ管理が存在しない',
            maturity_l1_name: 'レベル 1: 初期的',
            maturity_l1_desc: '基本的なセキュリティ管理が一部適用されている',
            maturity_l2_name: 'レベル 2: 管理済み',
            maturity_l2_desc: 'セキュリティ管理が体系的に管理されている',
            maturity_l3_name: 'レベル 3: 定義済み',
            maturity_l3_desc: '標準的なプロセスとポリシーが確立されている',
            maturity_l4_name: 'レベル 4: 定量的管理',
            maturity_l4_desc: '測定可能な指標で管理されている',
            maturity_l5_name: 'レベル 5: 最適化',
            maturity_l5_desc: '継続的な改善が行われている',
            label_gap_process: 'Gap分析プロセス',
            gap_proc_st1_title: '目標状態の定義',
            gap_proc_st1_desc: 'ビジネス目標と規制要件を考慮し、ゼロトラストの目標状態を定義します。',
            gap_proc_st2_title: 'ギャップの特定',
            gap_proc_st2_desc: '現状と目標を比較し、技術、プロセス、人材面のギャップを特定します。',
            gap_proc_st3_title: '影響分析',
            gap_proc_st3_desc: '各ギャップがビジネスとセキュリティに与える影響を分析します。',
            gap_proc_st4_title: '改善策の導出',
            gap_proc_st4_desc: 'ギャップを解消するための具体的な改善ロードマップを策定します。',
            label_risk_method: 'リスク評価手法',
            risk_meth_l_title: '発生可能性 (Likelihood)',
            risk_meth_l_li1: '低: 発生の可能性が極めて低い',
            risk_meth_l_li2: '中: 発生の可能性がある',
            risk_meth_l_li3: '高: 発生の可能性が高い',
            risk_meth_i_title: '影響度 (Impact)',
            risk_meth_i_li1: '低: 軽微な影響',
            risk_meth_i_li2: '中: 重大な影響',
            risk_meth_i_li3: '高: 深刻な影響',
            risk_meth_i_li4: '致命的: 事業継続を脅かす影響',
            label_strategy_elements: '戦略策定要素',
            strategy_v_title: '🎯 ビジョンと目標',
            strategy_v_li1: 'ゼロトラストビジョンの定義',
            strategy_v_li2: 'ビジネス目標との整合',
            strategy_v_li3: '成功指標 (KPI) の定義',
            strategy_v_li4: '測定方法の確立',
            strategy_p_title: '📜 原則とポリシー',
            strategy_p_li1: 'ゼロトラスト原則の定義',
            strategy_p_li2: 'セキュリティ規定体系',
            strategy_p_li3: 'ガバナンスモデル',
            strategy_p_li4: '役割と責任 (RACI)',
            strategy_r_title: '🗺️ 実装ロードマップ',
            strategy_r_li1: '段階的な実装計画',
            strategy_r_li2: '早期成果 (Quick Wins) の特定',
            strategy_r_li3: '長期目標の設定',
            strategy_r_li4: 'マイルストーンの定義',
            strategy_i_title: '💰 投資計画',
            strategy_i_li1: '予算見積もり',
            strategy_i_li2: 'ROI分析',
            strategy_i_li3: 'コスト最適化案',
            strategy_i_li4: '段階的投資スケジュール',
            label_roadmap_phases: 'ロードマップ段階',
            roadmap_ph1_title: 'フェーズ 1: 基盤構築 (3-6ヶ月)',
            roadmap_ph1_li1: 'MFAの全社適用',
            roadmap_ph1_li2: '基本的なID管理の構築',
            roadmap_ph1_li3: 'エンドポイントの要塞化',
            roadmap_ph1_li4: 'ログ収集基盤の構築',
            roadmap_ph2_title: 'フェーズ 2: コア実装 (6-12ヶ月)',
            roadmap_ph2_li1: 'ZTNAの実装',
            roadmap_ph2_li2: 'マイクロセグメンテーション',
            roadmap_ph2_li3: 'SIEMの高度化',
            roadmap_ph2_li4: '暗号化の適用拡大',
            roadmap_ph3_title: 'フェーズ 3: 高度化 (12-18ヶ月)',
            roadmap_ph3_li1: 'SOARの導入',
            roadmap_ph3_li2: 'UEBAの適用',
            roadmap_ph3_li3: 'DevSecOpsパイプライン',
            roadmap_ph3_li4: 'ポリシー適用の自動化',
            roadmap_ph4_title: 'フェーズ 4: 最適化 (18-24ヶ月)',
            roadmap_ph4_li1: 'AI/MLベースの監視',
            roadmap_ph4_li2: '完全な自動化',
            roadmap_ph4_li3: '継続的なプロセスの改善',
            roadmap_ph4_li4: '効果測定と微調整',
            benefit_sec_title: 'セキュリティ強化',
            benefit_sec_li1: '侵害リスクを70%削減',
            benefit_sec_li2: '横方向の攻撃を遮断',
            benefit_sec_li3: '内部不正の検知精度向上',
            benefit_sec_li4: 'ゼロデイ攻撃への耐性',
            benefit_reg_title: 'コンプライアンス',
            benefit_reg_li1: '金融規制への準拠',
            benefit_reg_li2: '個人情報保護法対応',
            benefit_reg_li3: '監査対応の迅速化',
            benefit_reg_li4: '監査コスト50%削減',
            benefit_cost_title: 'コスト削減',
            benefit_cost_li1: '事故対応費用の低減',
            benefit_cost_li2: 'VPNインフラの維持費削減',
            benefit_cost_li3: '運用効率30%アップ',
            benefit_cost_li4: '管理負荷の集約化',
            benefit_prod_title: '生産性の向上',
            benefit_prod_li1: '安全なリモートワーク環境',
            benefit_prod_li2: 'SSOによる利便性向上',
            benefit_prod_li3: 'ユーザー体験の改善',
            benefit_prod_li4: 'ビジネス継続性の確保',
            benefit_vis_title: '可視性の確保',
            benefit_vis_li1: '全アクセスのモニタリング',
            benefit_vis_li2: 'リアルタイムの脅威検知',
            benefit_vis_li3: '統合ダッシュボード',
            benefit_vis_li4: 'データに基づく意思決定',
            benefit_dx_title: 'DXの加速',
            benefit_dx_li1: '安全なクラウド移行',
            benefit_dx_li2: 'DevSecOps文化の定着',
            benefit_dx_li3: 'アジャイルなセキュリティ',
            benefit_dx_li4: 'イノベーション速度向上',
            title_success_cases: '成功事例',
            subtitle_success_cases: '金融機関向け導入リファレンス',
            case_a_bank: 'A銀行',
            type_city_bank: '都市銀行',
            label_challenge: '課題',
            case_a_challenge: 'クラウド移行に伴うセキュリティ、レガシー統合',
            label_solution: '解決策',
            case_a_solution: 'ハイブリッドID管理、ZTNA、セグメンテーション',
            label_results: '成果',
            case_a_res1: '事故発生率85%削減',
            case_a_res2: 'セキュアなリモートアクセス',
            case_a_res3: '監査対応時間60%短縮',
            case_b_sec: 'B証권',
            type_sec_firm: '証券会社',
            case_b_challenge: 'テレワーク拡大のリスク、内部脅威の増加',
            case_b_solution: '全社MFA、EDR、SIEM/UEBA導入',
            case_b_res1: '内部脅威検知率90%向上',
            case_b_res2: '検知時間70%短縮',
            case_b_res3: 'ユーザー満足度95%',
            case_c_ins: 'C保険',
            type_ins_firm: '保険会社',
            case_c_challenge: '情報漏えいリスク、規制当局への対応',
            case_c_solution: '暗号化の徹底、DLP、PAM、CASB',
            case_c_res1: '個人情報暗호화率100%',
            case_c_res2: 'データ漏えい事故 0件',
            case_c_res3: '完璧なコンプライアンス維持',
            cta_consult_title: 'ゼロトラストへの旅を始めましょう',
            cta_consult_subtitle: '専門コンサルタントが貴社のセキュリティ変革を支援します',
            // Consulting Detail
            consult_overview_lead: 'ゼロトラストは「決して信頼せず、常に検証せよ（Never Trust, Always Verify）」という原則に基づいた次世代のセキュリティパラダイムです。',
            consult_overview_p1: '従来の境界型セキュリティモデルから脱却し、すべてのユーザー、デバイス、アプリケーションを継続的に検証し、最小権限の原則を適用することで、組織のセキュリティ体制を根本的に強化します。',
            consult_overview_p2: 'ZeroTrust Labのセキュリティコンサルティングサービスは、金融機関の現状を正確に分析し、最適なゼロトラスト戦略を策定することで、安全なデジタルトランスフォーメーションを支援します。',
            stat_consult_avg_period: '平均コンサルティング期間',
            why_zt_title: 'なぜゼロトラストが必要なのか？',
            why_zt_subtitle: '変化する脅威環境とビジネス要件',
            why_zt_card1_title: 'クラウドへの移行',
            why_zt_card1_desc: 'オンプレミスからクラウドへの移行が加速するにつれて、従来の境界型セキュリティモデルの限界が明確になりました。',
            why_zt_card1_li1: 'ハイブリッドクラウド環境の増加',
            why_zt_card1_li2: 'SaaSアプリケーションの普及',
            why_zt_card1_li3: '境界の曖昧化',
            why_zt_card2_title: 'リモートワークの拡大',
            why_zt_card2_desc: '在宅勤務とハイブリッド勤務環境が日常化するにつれて、いつでもどこでも安全なアクセスが必要になります。',
            why_zt_card2_li1: 'BYOD（Bring Your Own Device）の増加',
            why_zt_card2_li2: '多様なネットワーク環境',
            why_zt_card2_li3: 'エンドポイントセキュリティの重要性増大',
            label_deliverables: '成果物',
            btn_view_sample: 'サンプルを見る',
            sample_as_is: '📄 現状分析レポート (As-Is Report)',
            sample_network: '🗺️ 네트워크 다이어그램',
            consult_step3_title: 'Gap分析およびリスク評価',
            consult_step3_desc: '現状と目標状態とのギャップを分析し、セキュリティリスクを評価して優先順位を決定します。',
            duration_1w: '1週間',
            consult_step4_title: '戦略策定およびロード맵',
            consult_step4_desc: '組織に最適化されたゼロトラスト戦略を策定し、段階的な実装ロードマップを提示します。',
            duration_1_2w: '1-2週間',
            // Implementation Detail
            impl_overview_lead: 'コンサルティング段階で策定した戦略と設計に基づき、実際のゼロトラストインフラを構築し、必要なセキュリティソリューションを統合して運用可能なシステムを完成させます。',
            impl_overview_p1: 'IAM/PAM、ZTNA、マイクロセグメンテーション、SIEM/SOARなど、主要なセキュリティソリューションを金融機関のIT環境に最適化して実装します。',
            impl_overview_p2: 'パイロット実装から全社展開まで段階的なアプローチを通じて、ビジネス継続性を確保しながら安全にゼロトラストアーキテクチャへ移行します。',
            stat_impl_projects: '구축 프로젝트',
            stat_impl_solutions: '통합 솔루션',
            stat_impl_availability: '시스템 가용성',
            stat_impl_avg_period: '평균 구축 기간',
            // Operation Detail
            oper_overview_lead: '構築されたゼロトラストシステムの性能を維持し、変化するセキュリティ脅威にリアルタイムで対応し、システムを継続的に最適化します。',
            oper_overview_p1: '日本の金融圏特有のセキュリティ規制とIT環境を深く理解する専門家が、SOC運用、インシデント対応、ポリシー管理など、あらゆる領域にわたってプレミアムな運用サービスを提供します。',
            oper_overview_p2: '単なるモニタリングを超え、データ分析によるインテリジェントな脅威検知と自動化された対応（SOAR）体制を運用し、セキュリティ運用効率を最大化します。',
            stat_oper_detection: '脅威検知率',
            stat_oper_uptime: '무정지 관리',
            // Research Detail
            res_overview_lead: '急変するセキュリティ脅威環境において、金融機関が最先端のセキュリティ体制を維持できるよう、グローバルな新技術を研究し、革新的なソリューションを開発します。',
            res_overview_p1: 'ZeroTrust LabのR&D本部は、単なる理論研究を超え、実際の金融インフラで検証可能な技術的実装案を提示します。NIST、CISAなどのグローバル基準と金融庁のローカル基準を融合した最高のセキュリティ標準を提案します。',
            res_overview_p2: '私たちは、AIベースの脅威検知、量子耐性暗号化、ブロックチェーンベースの身元認証など、次世代のゼロトラスト技術を先駆的に研究し、お客様のビジネスを保護します。',
            stat_res_experts: '전문 연구원',
            stat_res_compliance: '금융 규제 적합성',
            // Samples Map
            samples: {
                '현황 분석 보고서': '組織の現在のセキュリティレベルを7つの主要領域で定量的に評価した分析データです。<br>従来の境界型セキュリティモデルの限界と、侵害発生時の潜在的なリスク経路を視覚化して提供し、金融庁ガイドラインに基づくGap分析結果が含まれます。',
                '네트워크 다이어그램': 'ユーザー身元（Identity）ベースの論理的境界設定を反映した目標アーキテクチャ設計図です。<br>マイクロセグメンテーションによる内部トラフィック制御とZTNA連携構成を定義し、安全なクラウドおよびリモートアクセスにおけるトラフィックフローを視覚化します。',
                '프로젝트 계획서': 'ゼロトラスト導入目標、全体推進スケジュール（WBS）、リソースおよび段階別成果物定義を含むマスタープランです。<br>ビジネス継続性確保のための移行戦略とROI分析、規制対応の適切性検討計画が含まれた専門的な実行指針書です。',
                '위험 평가 보고서': '移行時に発生しうる技術的・管理的なセキュリティリスク要素を事前に特定し、優先順位を算定します。<br>NIST RMFに基づくリスク評価スコアにより、残存リスクを最小化するための制御策と、金融機関の主要資産アクセス制御における脆弱性分析結果を明記します。',
                '구현 로드맵': '組織の成熟度に応じて、基盤構築、コア実装、高度化、最適化の4段階実行戦略を提示します。<br>導入技術（IAM、ZTNAなど）と業務プロセス変更事項をタイムライン別に構成し、金融当局の政策変更に柔軟に対応するシナリオを含みます。',
                '상세 설계서': 'ゼロトラストアーキテクチャの詳細な技術要件とソリューション間の相互作用を定義した文書です。<br>ポリシー管理ポイント（PDP）およびポリシー決定ポイント（PEP）の物理的/論理的配置とインターフェース仕様、セキュリティプロトコル設計が含まれます。',
                '운영 매뉴얼': '構築されたゼロトラストシステムの効率的な運用を目的とした、日次点検項目とポリシー更新手順のガイドです。<br>管理者権限割り当て基準とセキュリティ監査ログ分析方法論を含み、実務者の技術習熟度を保証します。'
            }
        },
        en: {
            nav_home: 'Home',
            nav_about: 'About',
            nav_services: 'Services',
            nav_solutions: 'Solutions',
            nav_insights: 'ZT Insights',
            nav_process: 'Process',
            nav_contact: 'Contact',
            page_title: 'ZeroTrust Lab - Financial Zero Trust Architecture Institute',
            meta_desc: 'ZeroTrust Lab - Specialized institute for Zero Trust architecture for financial companies. One-stop services from consulting to deployment and operations.',
            // Hero
            hero_badge: 'Never Trust, Always Verify',
            hero_title: 'The Beginning of Financial Zero Trust',
            hero_subtitle: 'Zero Trust architecture research, consulting, implementation, and operation support for financial companies.<br>Securely realize digital transformation with the next-generation security paradigm.',
            btn_consult: 'Request Free Consultation',
            btn_more: 'Explore Services',
            title_consulting: 'Security Consulting',
            title_implementation: 'System Implementation',
            title_operation: 'Operation Support',
            title_research: 'R&D Services',
            title_insights: 'ZT Insights',
            insights_subtitle: 'Latest Zero Trust global trends and academic materials analyzed by NotebookLM',
            news_title: 'Latest & Global News',
            news_subtitle: 'Key Zero Trust implementation cases and policy trends worldwide',
            paper_title: 'Research & Whitepapers',
            paper_subtitle: 'In-depth technical analysis and academic research achievements',
            // Section Titles
            section_about_title: 'About Us',
            section_about_subtitle: 'The Leading Zero Trust Security Specialist for Financial Institutions',
            section_services_title: 'Services',
            section_services_subtitle: 'One-stop Zero Trust Services from Consulting to Operation',
            section_solutions_title: 'Solutions',
            section_solutions_subtitle: 'Optimized Zero Trust Security Solutions for Finance',
            section_process_title: 'Process',
            section_process_subtitle: 'Systematic and Proven Zero Trust Implementation Procedures',
            section_contact_title: 'Contact Us',
            section_contact_subtitle: 'Take the first step towards Zero Trust architecture implementation',
            // About Detail
            about_vision_title: 'Our Vision',
            about_vision_desc: 'As a leader in financial Zero Trust architecture, we build a secure and reliable digital financial environment.',
            about_mission_title: 'Our Mission',
            about_mission_desc: 'Combining cutting-edge security technology with financial expertise to securely support our clients\' digital transformation.',
            about_value_title: 'Core Values',
            about_value_desc: 'Providing customer-centric, customized security solutions based on expertise, reliability, and innovation.',
            // Service Features
            feat_maturity_eval: 'Security Maturity Evaluation',
            feat_risk_anal: 'Risk Analysis & Assessment',
            feat_compl_anal: 'Compliance Analysis',
            feat_arch_design: 'Architecture Design',
            feat_iam_pam: 'IAM/PAM Deployment',
            feat_ztna_impl: 'ZTNA Implementation',
            feat_micro_seg: 'Micro-segmentation',
            feat_siem_soar: 'SIEM/SOAR Integration',
            feat_soc_oper: '24/7 SOC Operations',
            feat_threat_resp: 'Threat Detection & Response',
            feat_perf_mon: 'Performance Monitoring',
            feat_reg_audit: 'Regular Inspection & Improvement',
            feat_zt_research: 'Zero Trust Research',
            feat_sec_tech: 'Security Tech Development',
            feat_auto_tools: 'Automation Tool Development',
            feat_whitepaper: 'Whitepapers & Guides',
            btn_view_detail: 'View Detail →',
            badge_popular: 'Popular',
            // Service Detail
            service_consult_desc: 'Status analysis, Gap analysis, Zero Trust strategy establishment, and roadmap design',
            service_impl_desc: 'Zero Trust infrastructure construction, security solution integration and implementation',
            service_oper_desc: '24/7 security monitoring, incident response, and continuous improvement',
            service_rd_desc: 'Modern security tech research, specialized financial solution development',
            // Solutions Detail
            sol_id_title: 'Identity Management',
            sol_id_desc: 'All access must undergo strong authentication. Security policies are established centered on the identity of users, devices, and applications.',
            sol_id_tech1_title: 'IAM (Identity and Access Management)',
            sol_id_tech1_desc: 'Okta, Azure AD, Ping Identity, ForgeRock',
            sol_id_tech1_li1: 'Single Sign-On (SSO)',
            sol_id_tech1_li2: 'Multi-Factor Authentication (MFA)',
            sol_id_tech1_li3: 'Role-Based Access Control (RBAC)',
            sol_id_tech2_title: 'PAM (Privileged Access Management)',
            sol_id_tech2_desc: 'CyberArk, BeyondTrust, HashiCorp Vault',
            sol_id_tech2_li1: 'Privileged Account Management',
            sol_id_tech2_li2: 'Session Monitoring & Recording',
            sol_id_tech2_li3: 'Just-In-Time Provisioning',
            sol_net_title: 'Network Security',
            sol_net_desc: 'Apply security policies regardless of network location and block lateral movement with micro-segmentation.',
            tab_identity: 'Identity',
            tab_device: 'Devices',
            tab_network: 'Network',
            tab_application: 'Apps',
            sol_dev_title: 'Device Security (Devices)',
            sol_dev_desc: 'Continuously assess the security status of all devices and block access from unauthorized or vulnerable devices.',
            sol_dev_tech1_title: 'EDR/XDR',
            sol_dev_tech1_desc: 'CrowdStrike Falcon, SentinelOne, Cortex XDR',
            sol_dev_tech1_li1: 'Real-time Threat Detection & Response',
            sol_dev_tech1_li2: 'Behavioral Analysis',
            sol_dev_tech1_li3: 'Automated Isolation & Recovery',
            sol_dev_tech2_title: 'MDM/UEM',
            sol_dev_tech2_desc: 'VMware Workspace ONE, Microsoft Intune',
            sol_dev_tech2_li1: 'Device Enrollment & Management',
            sol_dev_tech2_li2: 'Policy Deployment & Enforcement',
            sol_dev_tech2_li3: 'Remote Wipe',
            sol_net_title: 'Network Security (Network)',
            sol_net_desc: 'Apply security policies regardless of network location and block lateral movement with micro-segmentation.',
            sol_net_tech1_title: 'ZTNA (Zero Trust Network Access)',
            sol_net_tech1_desc: 'Zscaler, Palo Alto Prisma Access, Cloudflare',
            sol_net_tech1_li1: 'Application-level Access Control',
            sol_net_tech1_li2: 'VPN Replacement',
            sol_net_tech1_li3: 'Context-based Access Policy',
            sol_net_tech2_title: 'Micro-segmentation',
            sol_net_tech2_desc: 'VMware NSX, Cisco ACI, Illumio',
            sol_net_tech2_li1: 'Workload Traffic Control',
            sol_net_tech2_li2: 'East-West Traffic Visibility',
            sol_net_tech2_li3: 'Policy-based Segmentation',
            sol_app_title: 'Application Security (Application)',
            sol_app_desc: 'Apply security policies at the application level and protect communication between microservices.',
            sol_app_tech1_title: 'API Gateway & Security',
            sol_app_tech1_desc: 'Kong Gateway, Apigee, AWS API Gateway',
            sol_app_tech1_li1: 'API Authentication & Authorization',
            sol_app_tech1_li2: 'Rate Limiting',
            sol_app_tech1_li3: 'API Threat Detection',
            sol_app_tech2_title: 'WAF (Web Application Firewall)',
            sol_app_tech2_desc: 'Cloudflare WAF, AWS WAF, F5 Advanced WAF',
            sol_app_tech2_li1: 'OWASP Top 10 Defense',
            sol_app_tech2_li2: 'DDoS Defense',
            sol_app_tech2_li3: 'Bot Management',
            sol_data_title: 'Data Security (Data)',
            sol_data_desc: 'Manage data classification and lifecycle with data-centric security.',
            sol_data_tech1_title: 'DLP (Data Loss Prevention)',
            sol_data_tech1_desc: 'Symantec DLP, McAfee DLP, Forcepoint',
            sol_data_tech1_li1: 'Data Discovery & Classification',
            sol_data_tech1_li2: 'Data Leak Detection & Blocking',
            sol_data_tech1_li3: 'Policy-based Encryption',
            sol_data_tech2_title: 'Data Encryption',
            sol_data_tech2_desc: 'Thales CipherTrust, AWS KMS, Azure Key Vault',
            sol_data_tech2_li1: 'Data-at-Rest Encryption',
            sol_data_tech2_li2: 'Data-in-Transit Encryption',
            sol_data_tech2_li3: 'Key Management',
            sol_vis_title: 'Visibility & Analytics',
            sol_vis_desc: 'Gain real-time visibility into all activities and detect anomalous behavior.',
            sol_vis_tech1_title: 'SIEM',
            sol_vis_tech1_desc: 'Splunk, IBM QRadar, Microsoft Sentinel',
            sol_vis_tech1_li1: 'Log Collection & Normalization',
            sol_vis_tech1_li2: 'Real-time Correlation Analysis',
            sol_vis_tech1_li3: 'Threat Detection Rules',
            sol_vis_tech2_title: 'UEBA',
            sol_vis_tech2_desc: 'Exabeam, Securonix, Gurucul',
            sol_vis_tech2_li1: 'Baseline Behavioral Analysis',
            sol_vis_tech2_li2: 'Anomalous Behavior Detection',
            sol_vis_tech2_li3: 'Insider Threat Detection',
            sol_auto_title: 'Automation & Orchestration',
            sol_auto_desc: 'Realize automated application of security policies and incident response automation.',
            sol_auto_tech1_title: 'SOAR',
            sol_auto_tech1_desc: 'Palo Alto XSOAR, Splunk Phantom, IBM Resilient',
            sol_auto_tech1_li1: 'Playbook Automation',
            sol_auto_tech1_li2: 'Incident Response Orchestration',
            sol_auto_tech1_li3: 'Threat Intelligence Integration',
            sol_auto_tech2_title: 'DevSecOps',
            sol_auto_tech2_desc: 'GitLab CI/CD, Jenkins, GitHub Actions',
            sol_auto_tech2_li1: 'Automated Security Testing',
            sol_auto_tech2_li2: 'Container Image Scanning',
            sol_auto_tech2_li3: 'Policy-based Deployment',
            tab_data: 'Data',
            tab_visibility: 'Visibility',
            tab_automation: 'Automation',
            // Process Detail
            proc_step1_title: 'Status Analysis & Assessment',
            proc_step1_desc: 'Gap analysis through status investigation and security maturity evaluation',
            proc_step2_title: 'Strategy & Design',
            proc_step2_desc: 'Target architecture design and implementation roadmap establishment',
            proc_step3_title: 'Implementation & Deployment',
            proc_step3_desc: 'Phased solution introduction and architecture implementation',
            proc_step4_title: 'Operational Handover & Stabilization',
            proc_step4_desc: 'Operational stabilization support and handover to a professional team',
            proc_step5_title: 'Continuous Improvement',
            proc_step5_desc: 'Security policy optimization and regular technical updates',
            proc_step1_li1: 'Status Investigation (As-Is Analysis)',
            proc_step1_li2: 'Security Maturity Evaluation',
            proc_step1_li3: 'Gap Analysis & Risk assessment',
            proc_step1_li4: 'Compliance Analysis',
            proc_step2_li1: 'Zero Trust Strategy Establishment',
            proc_step2_li2: 'Target Architecture Design',
            proc_step2_li3: 'Solution Selection',
            proc_step2_li4: 'Implementation Plan Establishment',
            proc_step3_li1: 'Pilot Implementation',
            proc_step3_li2: 'Phased Expansion',
            proc_step3_li3: 'Implementation by Area',
            proc_step3_li4: 'Integration Testing',
            proc_step4_li1: 'Operational Handover',
            proc_step4_li2: 'Stabilization Support',
            proc_step4_li3: 'Performance Measurement',
            proc_step4_li4: 'Team Training',
            proc_step5_li1: 'Regular Inspection & Evaluation',
            proc_step5_li2: 'Policy & Process Improvement',
            proc_step5_li3: 'Technical Updates',
            proc_step5_li4: 'Education & Awareness',
            // Service Detail Page Contents
            consult_subtitle: 'Professional consulting for Zero Trust architecture adoption in financial institutions',
            consult_overview_title: 'What is Security Consulting?',
            impl_subtitle: 'Building Zero Trust infrastructure and integrating security solutions',
            impl_overview_title: 'What is System Implementation?',
            oper_subtitle: '24/7 seamless monitoring and swift incident response',
            oper_overview_title: 'Sustainable Security Operation',
            research_subtitle: 'Global leading technology research and optimization guidelines for finance',
            research_overview_title: 'Designing the Future of Security',
            // Stat Labels
            stat_consult_proj: 'Consulting Projects',
            stat_cust_sat: 'Customer Satisfaction',
            stat_deliverables: 'Expert Deliverables',
            stat_monitoring: '24/7 Monitoring',
            stat_resp_time: 'Avg. Response Time',
            stat_whitepapers: 'Whitepapers Issued',
            stat_patents: 'Patents Held',
            // Hero Stats
            stat_projects: 'Financial Projects',
            stat_availability: 'System Availability',
            stat_security: 'Security Monitoring',
            // Contact Detail
            contact_company_name: 'ZeroTrust Lab',
            contact_address_label: 'Address',
            contact_address_val: '123 Teheran-ro, Gangnam-gu, Seoul<br>Zero Trust Tower, 10th Floor',
            contact_phone_label: 'Phone',
            contact_email_label: 'Email',
            contact_hours_label: 'Business Hours',
            contact_hours_val: 'Weekdays 09:00 - 18:00<br>Closed on Weekends and Holidays',
            // Form Detail
            form_company: 'Company *',
            form_name: 'Contact Name *',
            form_position: 'Position',
            form_email: 'Email *',
            form_phone: 'Phone *',
            form_service: 'Interested Service *',
            form_select_placeholder: 'Please select',
            form_opt_consulting: 'Security Consulting',
            form_opt_implementation: 'System Implementation',
            form_opt_operation: 'Operation Support',
            form_opt_research: 'R&D Services',
            form_opt_all: 'All Services',
            form_message: 'Message *',
            form_submit: 'Request Consultation',
            // Implementation Service Keys
            label_impl_areas: 'Implementation Areas',
            subtitle_impl_areas: 'System implementation for each of the 7 core Zero Trust areas',
            impl_area1_title: 'Identity & Access Management',
            impl_area1_desc: 'Centrally manage the identities of all users and devices, implementing strong authentication and granular access controls.',
            impl_area2_title: 'Network Security',
            impl_area2_desc: 'Realize network-level Zero Trust with ZTNA replacing VPNs and micro-segmentation.',
            impl_area3_title: 'Endpoint Security',
            impl_area3_desc: 'Evaluate the security posture of all devices in real-time and detect/respond to threats immediately.',
            impl_area4_title: 'Visibility & Analytics',
            impl_area4_desc: 'Integrate and analyze all security events to build a real-time threat detection and response system.',
            label_impl_process: 'Deployment Process',
            subtitle_impl_process: 'Systematic 6-Stage Deployment Methodology',
            impl_step1_title: 'Deployment Planning',
            duration_2_3w: '2-3 Weeks',
            impl_step1_desc: 'Establish detailed deployment plans based on consulting results and set up project management frameworks.',
            impl_act_plan_title: 'Project Planning',
            impl_act_design_title: 'Technical Design',
            impl_act_env_title: 'Env Preparation',
            impl_act_team_title: 'Team Formation',
            impl_step2_title: 'Pilot Implementation',
            duration_4_6w: '4-6 Weeks',
            impl_step2_desc: 'Implement a pilot in a limited scope to verify the design and identify issues in advance.',
            impl_step3_title: 'Infra Construction',
            duration_6_10w: '6-10 Weeks',
            impl_step3_desc: 'Construct the underlying infrastructure for a Zero Trust architecture.',
            impl_step4_title: 'Solution Integration',
            duration_8_12w: '8-12 Weeks',
            impl_step4_desc: 'Integrate each security solution and link with existing systems to complete the integrated security framework.',
            impl_step5_title: 'Enterprise Expansion',
            duration_8_16w: '8-16 Weeks',
            impl_step5_desc: 'Expand the pilot-verified system to the entire enterprise.',
            impl_step6_title: 'Testing & Verification',
            impl_step6_desc: 'Comprehensively test and verify the functionality, performance, and security of the implemented system.',
            label_tech_stack: 'Key Technology Stack',
            subtitle_tech_stack: 'Proven Enterprise-Grade Security Solutions',
            label_impl_cases: 'Deployment Cases',
            subtitle_impl_cases: 'Zero Trust Deployment References for Financial Institutions',
            cta_impl_title: 'Start Your Zero Trust System Deployment',
            cta_impl_subtitle: 'ZeroTrust Lab\'s expert engineers will build your security infrastructure',
            // Operation Service Keys
            label_oper_models: 'Key Operation Models',
            subtitle_oper_models: 'Flexible operation support optimized for client environments',
            oper_model1_title: 'Security Operations Center (SOC)',
            oper_model1_desc: 'Centrally collect enterprise-wide security events and analyze threats in real-time through the SOC.',
            oper_model2_title: 'Incident Response (CERT)',
            oper_model2_desc: 'Immediately deploy response teams in the event of a security incident to minimize damage and prevent recurrence.',
            oper_model3_title: 'Security Policy & Config Management',
            oper_model3_desc: 'Update and manage IAM and ZTNA policies, the core of Zero Trust, in real-time according to business changes.',
            oper_model4_title: 'Regular Inspection & Reporting',
            oper_model4_desc: 'Regularly check system health and analyze security maturity trends to support management reporting.',
            label_oper_process: 'Operation Process',
            subtitle_oper_process: 'Operation Lifecycle for Continuous Improvement',
            oper_phase1_title: 'Continuous Monitoring & Analysis',
            label_realtime: 'Real-time',
            oper_phase1_desc: 'Collect data on all endpoints, networks, and user behaviors to detect anomalies.',
            label_major_oper_deliverables: 'Key Operational Deliverables',
            oper_phase2_title: 'Threat Response & Remediation',
            label_on_incident: 'On Incident',
            oper_phase2_desc: 'Prioritize detected threats and execute auto/manual responses according to pre-defined playbooks.',
            oper_phase3_title: 'System Optimization & Advancement',
            label_quarterly: 'Quarterly',
            oper_phase3_desc: 'Modify inefficient policies identified during operation and advance detection rules reflecting threat trends.',
            cta_oper_title: 'Leave Perfect Security Operation to Experts',
            cta_oper_subtitle: 'ZeroTrust Lab\'s expert operation team protects your infrastructure 365 days a year',
            btn_oper_consult: 'Request Operation Consultation',
            // Research Service Keys
            label_res_areas: 'Core Research Areas',
            subtitle_res_areas: 'Securing strategic technologies for future security competitiveness',
            res_area1_title: 'Technology Verification (PoC)',
            res_area1_desc: 'Test the latest solutions from global security vendors in financial environments and issue verification reports.',
            res_area2_title: 'Global Trend Analysis',
            res_area2_desc: 'Analyze quarterly global Zero Trust trends and the latest breach patterns to provide regular briefings.',
            res_area3_title: 'Open Source/Automation Tool Dev',
            res_area3_desc: 'Independently develop custom automation scripts and open-source security tools to increase operation efficiency.',
            res_area4_title: 'Guideline & Standard Establishment',
            res_area4_desc: 'Develop Zero Trust architecture design guidelines reflecting financial sector characteristics to lead standardization.',
            label_res_results: 'Research Deliverables',
            subtitle_res_results: 'Professional knowledge assets provided by ZeroTrust Lab',
            res_cat1_title: 'Whitepapers & Research',
            res_cat2_title: 'Implementation Guidelines',
            cta_res_title: 'Considering New Technology Adoption?',
            cta_res_subtitle: 'Find clear answers through ZeroTrust Lab\'s research data and expert insights',
            btn_res_consult: 'Request Research Consultation',
            // Insights Detail
            news_1_title: '[2025 Report] Zero Trust Completed: From \'Philosophy\' to \'Architecture\'',
            news_1_desc: 'Impact of National Security Framework (N2SF) and Guideline 2.0 on the domestic security industry and case analysis.',
            news_2_title: 'Expanding 2025 Zero Trust Pilot Projects: 6 Consortia Selected',
            news_2_desc: 'Detailed look at pilot projects integrating next-gen security tech like AI cloud security and Post-Quantum Cryptography (PQC).',
            news_3_title: 'Zero Trust in Government: 2025 Market Trends',
            news_3_desc: 'US Department of Defense (DoD) roadmap and adoption status of Zero Trust frameworks in government agencies, and the role of AI.',
            paper_1_title: 'Redefining Security Paradigms in the Digital Age',
            paper_1_desc: 'Empirical study on the application of new technologies and Zero Trust principles in connected vehicles integrated with AI.',
            paper_2_title: 'Benefits of ZT Architecture: 2025 Complete Guide',
            paper_2_desc: 'Market size analysis of Zero Trust with an average annual growth rate of 17.4% and guide on operational efficiency/cost reduction.',
            btn_view_more: 'View More ➔',
            btn_read_paper: 'Read Full Paper ➔',
            // Tags
            tag_global_trend: 'Global Trend',
            tag_research_paper: 'Research Paper',
            tag_whitepaper: 'Whitepaper',
            tag_whitepaper_small: 'Whitepaper',
            btn_read_original: 'Read Original ➔',
            // Footer
            footer_desc: 'ZeroTrust Lab is a specialized institute for Zero Trust architecture leading the digital trust society.',
            footer_services: 'Services',
            footer_company: 'Company',
            footer_contact: 'Contact',
            footer_logo_text: 'ZeroTrust Lab',
            footer_privacy: 'Privacy Policy',
            footer_terms: 'Terms of Service',
            footer_address: '108 Yeouidae-ro, Yeongdeungpo-gu, Seoul',
            copyright: '&copy; 2026 ZeroTrust Lab. All rights reserved.',
            // Messages
            msg_fill_required: 'Please fill in all required fields.',
            msg_submit_success: 'Your inquiry has been received. We will contact you shortly.',
            msg_server_error: 'A server error occurred. Please try again later.',
            modal_sample_title: 'Deliverable Sample',
            modal_confirm: 'Confirm',
            modal_default_template: 'This is a standard template sample for the organization.<br><br> ZeroTrust Lab guarantees professional deliverables that comply with financial security guidelines and international standards.',
            consult_benefits_title: 'Expected Consulting Benefits',
            consult_benefits_subtitle: 'Value Gained through Zero Trust Adoption',
            consult_detail_title: 'Consulting Service Details',
            consult_detail_subtitle: 'Systematic and Professional 4-Stage Consulting Process',
            label_major_activities: 'Major Activities',
            activity_interview_title: 'Interviews & Workshops',
            activity_interview_li1: 'Management Interviews (Business Goals)',
            activity_interview_li2: 'IT Dept Interviews (Infra, Apps)',
            activity_interview_li3: 'Security Dept Interviews (Policies)',
            activity_interview_li4: 'User Interviews (Business Processes)',
            activity_docs_title: 'Document Review',
            activity_docs_li1: 'IT Architecture Definitions',
            activity_docs_li2: 'Network Diagrams',
            activity_docs_li3: 'Security Regulations & Procedures',
            activity_docs_li4: 'Compliance Related Documents',
            activity_tech_env_title: 'Technical Env Investigation',
            activity_tech_env_li1: 'Network Topology Analysis',
            activity_tech_env_li2: 'Application Inventory',
            activity_tech_env_li3: 'Data Flow Analysis',
            activity_tech_env_li4: 'Existing Solution Status',
            activity_user_dev_title: 'Users & Devices',
            activity_user_dev_li1: 'User Account Analysis',
            activity_user_dev_li2: 'Device Inventory',
            activity_user_dev_li3: 'Access Pattern Analysis',
            activity_user_dev_li4: 'BYOD Usage Status',
            label_eval_areas: 'Evaluation Areas',
            eval_id_li1: 'MFA Scope',
            eval_id_li2: 'IAM Solution Maturity',
            eval_id_li3: 'Privileged ID Management (PAM)',
            eval_id_li4: 'SSO Implementation Status',
            eval_id_li5: 'Identity Governance',
            eval_dev_li1: 'Endpoint Security',
            eval_dev_li2: 'Device Management (MDM)',
            eval_dev_li3: 'Posture Assessment',
            eval_dev_li4: 'BYOD Policies',
            eval_dev_li5: 'Device Trust Evaluation',
            eval_net_li1: 'Network Segmentation',
            eval_net_li2: 'Remote Access Methods',
            eval_net_li3: 'Firewall Policies',
            eval_net_li4: 'Network Monitoring',
            eval_net_li5: 'Micro-segmentation',
            eval_app_li1: 'Security Testing',
            eval_app_li2: 'API Security',
            eval_app_li3: 'WAF Deployment Status',
            eval_app_li4: 'DevSecOps Maturity',
            eval_app_li5: 'Microservice Security',
            eval_data_li1: 'Data Classification System',
            eval_data_li2: 'Encryption Scope',
            eval_data_li3: 'DLP Solutions',
            eval_data_li4: 'Database Security',
            eval_data_li5: 'Key Management',
            eval_vis_li1: 'SIEM Status',
            eval_vis_li2: 'Log Management System',
            eval_vis_li3: 'Threat Detection Capabilities',
            eval_vis_li4: 'Incident Response',
            eval_vis_li5: 'UEBA Application',
            eval_auto_li1: 'Security Automation',
            eval_auto_li2: 'DevSecOps Practices',
            eval_auto_li3: 'SOAR Implementation',
            eval_auto_li4: 'Policy Automation',
            eval_auto_li5: 'IaC Security',
            label_maturity_levels: 'Maturity Levels',
            maturity_l0_name: 'Level 0: Non-existent',
            maturity_l0_desc: 'Security management in this area does not exist.',
            maturity_l1_name: 'Level 1: Initial',
            maturity_l1_desc: 'Basic security management is partially applied.',
            maturity_l2_name: 'Level 2: Managed',
            maturity_l2_desc: 'Security management is systematically managed.',
            maturity_l3_name: 'Level 3: Defined',
            maturity_l3_desc: 'Standard processes and policies are established.',
            maturity_l4_name: 'Level 4: Quantitatively Managed',
            maturity_l4_desc: 'Managed with measurable indicators.',
            maturity_l5_name: 'Level 5: Optimized',
            maturity_l5_desc: 'Continuous improvement is being implemented.',
            label_gap_process: 'Gap Analysis Process',
            gap_proc_st1_title: 'Target State Definition',
            gap_proc_st1_desc: 'Define the target state of Zero Trust, considering business goals and regulatory requirements.',
            gap_proc_st2_title: 'Gap Identification',
            gap_proc_st2_desc: 'Identify gaps in technology, process, and people by comparing the current and target state.',
            gap_proc_st3_title: 'Impact Analysis',
            gap_proc_st3_desc: 'Analyze the impact each gap has on business and security.',
            gap_proc_st4_title: 'Improvement Derivation',
            gap_proc_st4_desc: 'Establish a concrete improvement roadmap to resolve the identified gaps.',
            label_risk_method: 'Risk Assessment Method',
            risk_meth_l_title: 'Likelihood',
            risk_meth_l_li1: 'Low: Extremely low probability',
            risk_meth_l_li2: 'Mid: Probable',
            risk_meth_l_li3: 'High: Highly probable',
            risk_meth_i_title: 'Impact',
            risk_meth_i_li1: 'Low: Minor impact',
            risk_meth_i_li2: 'Mid: Major impact',
            risk_meth_i_li3: 'High: Serious impact',
            risk_meth_i_li4: 'Critical: Impact threatening business continuity',
            label_strategy_elements: 'Strategy Elements',
            strategy_v_title: '🎯 Vision & Goals',
            strategy_v_li1: 'Vision Definition',
            strategy_v_li2: 'Alignment with Business Goals',
            strategy_v_li3: 'KPI Definition',
            strategy_v_li4: 'Measurement Methods',
            strategy_p_title: '📜 Principles & Policies',
            strategy_p_li1: 'Zero Trust Principles',
            strategy_p_li2: 'Security Regulation System',
            strategy_p_li3: 'Governance Model',
            strategy_p_li4: 'Roles & Responsibilities (RACI)',
            strategy_r_title: '🗺️ Implementation Roadmap',
            strategy_r_li1: 'Phased Implementation Plan',
            strategy_r_li2: 'Quick Wins Identification',
            strategy_r_li3: 'Long-term Goal Setting',
            strategy_r_li4: 'Milestone Definition',
            strategy_i_title: '💰 Investment Plan',
            strategy_i_li1: 'Budget Estimation',
            strategy_i_li2: 'ROI Analysis',
            strategy_i_li3: 'Cost Optimization Options',
            strategy_i_li4: 'Investment Schedule',
            label_roadmap_phases: 'Roadmap Phases',
            roadmap_ph1_title: 'Phase 1: Foundation (3-6 Months)',
            roadmap_ph1_li1: 'MFA for All Enterprise',
            roadmap_ph1_li2: 'Basic Identity Management',
            roadmap_ph1_li3: 'Endpoint Hardening',
            roadmap_ph1_li4: 'Log Collection Foundation',
            roadmap_ph2_title: 'Phase 2: Core Implementation (6-12 Months)',
            roadmap_ph2_li1: 'ZTNA Implementation',
            roadmap_ph2_li2: 'Micro-segmentation Deployment',
            roadmap_ph2_li3: 'SIEM Advanced Tuning',
            roadmap_ph2_li4: 'Expansion of Encryption',
            roadmap_ph3_title: 'Phase 3: Optimization (12-18 Months)',
            roadmap_ph3_li1: 'SOAR Introduction',
            roadmap_ph3_li2: 'UEBA Application',
            roadmap_ph3_li3: 'DevSecOps Pipeline',
            roadmap_ph3_li4: 'Policy Automation',
            roadmap_ph4_title: 'Phase 4: Advanced (18-24 Months)',
            roadmap_ph4_li1: 'AI/ML Based Monitoring',
            roadmap_ph4_li2: 'Full Automation',
            roadmap_ph4_li3: 'Continuous Process Improvement',
            roadmap_ph4_li4: 'Outcome Measurement & Tuning',
            benefit_sec_title: 'Security Enhancement',
            benefit_sec_li1: 'Reduce breach risk by 70%',
            benefit_sec_li2: 'Block lateral movements',
            benefit_sec_li3: 'Improved insider threat detection',
            benefit_sec_li4: 'Resilience against zero-day attacks',
            benefit_reg_title: 'Compliance',
            benefit_reg_li1: 'Financial regulatory compliance',
            benefit_reg_li2: 'Privacy act compliance',
            benefit_reg_li3: 'Swift audit response',
            benefit_reg_li4: '50% reduction in audit costs',
            benefit_cost_title: 'Cost Reduction',
            benefit_cost_li1: 'Lower incident response costs',
            benefit_cost_li2: 'Reduced VPN maintenance',
            benefit_cost_li3: '30% increase in operations efficiency',
            benefit_cost_li4: 'Centralized management',
            benefit_prod_title: 'Productivity',
            benefit_prod_li1: 'Secure remote work environment',
            benefit_prod_li2: 'SSO for user convenience',
            benefit_prod_li3: 'Better user experience',
            benefit_prod_li4: 'Ensured business continuity',
            benefit_vis_title: 'Visibility',
            benefit_vis_li1: 'All-access monitoring',
            benefit_vis_li2: 'Real-time threat detection',
            benefit_vis_li3: 'Integrated dashboards',
            benefit_vis_li4: 'Data-driven decision making',
            benefit_dx_title: 'DX Acceleration',
            benefit_dx_li1: 'Secure cloud migration',
            benefit_dx_li2: 'DevSecOps culture establishment',
            benefit_dx_li3: 'Agile security environment',
            benefit_dx_li4: 'Increased innovation speed',
            title_success_cases: 'Success Cases',
            subtitle_success_cases: 'Introduction Reference for Financial Institutions',
            case_a_bank: 'A Bank',
            type_city_bank: 'Commercial Bank',
            label_challenge: 'Challenge',
            case_a_challenge: 'Legacy integration, security for cloud migration',
            label_solution: 'Solution',
            case_a_solution: 'Hybrid ID management, ZTNA, Segmentation',
            label_results: 'Results',
            case_a_res1: '85% reduction in incidents',
            case_a_res2: 'Secure remote access',
            case_a_res3: '60% shorter audit response time',
            case_b_sec: 'B Securities',
            type_sec_firm: 'Securities Firm',
            case_b_challenge: 'Insider threat increase, telecommuting risks',
            case_b_solution: 'Company-wide MFA, EDR, SIEM/UEBA',
            case_b_res1: '90% better insider threat detection',
            case_b_res2: '70% reduction in detection time',
            case_b_res3: '95% user satisfaction',
            case_c_ins: 'C Insurance',
            type_ins_firm: 'Insurance Firm',
            case_c_challenge: 'Regulator compliance, data leak risks',
            case_c_solution: 'Full encryption, DLP, PAM, CASB',
            case_c_res1: '100% PII encryption rate',
            case_c_res2: 'Zero data leak incidents',
            case_c_res3: 'Perfect compliance maintenance',
            cta_consult_title: 'Start Your Zero Trust Journey',
            cta_consult_subtitle: 'Our expert consultants will support your security transformation',
            // Consulting Detail
            consult_overview_lead: 'Zero Trust is a next-generation security paradigm based on the principle of \'Never Trust, Always Verify.\'',
            consult_overview_p1: 'It breaks away from legacy perimeter security, continuously verifying all users, devices, and apps, and applies the principle of least privilege to fundamentally strengthen the security posture.',
            consult_overview_p2: 'ZeroTrust Lab\'s security consulting analyzes financial institutions\' status and establishes optimal Zero Trust strategies to support safe digital transformation.',
            stat_consult_avg_period: 'Avg. Consulting Period',
            why_zt_title: 'Why Zero Trust?',
            why_zt_subtitle: 'Changing Threat Context & Business Requirements',
            why_zt_card1_title: 'Cloud Migration',
            why_zt_card1_desc: 'As migration to the cloud accelerates, the limitations of legacy perimeter security have become clear.',
            why_zt_card1_li1: 'Increase in hybrid cloud environments',
            why_zt_card1_li2: 'Proliferation of SaaS applications',
            why_zt_card1_li3: 'Fading of security perimeters',
            why_zt_card2_title: 'Remote Work Expansion',
            why_zt_card2_desc: 'With home and hybrid work becoming everyday, safe access from anywhere, at any time, is required.',
            why_zt_card2_li1: 'Increase in BYOD usage',
            why_zt_card2_li2: 'Diverse network environments',
            why_zt_card2_li3: 'Growing importance of endpoint security',
            label_deliverables: 'Deliverables',
            btn_view_sample: 'View Sample',
            sample_as_is: '📄 Status Analysis Report (As-Is)',
            sample_network: '🗺️ Network Diagram',
            consult_step3_title: 'Gap Analysis & Risk Assessment',
            consult_step3_desc: 'Analyze gaps between current and target state, evaluate security risks, and determine priorities.',
            duration_1w: '1 Week',
            consult_step4_title: 'Strategy & Roadmap',
            consult_step4_desc: 'Establish a Zero Trust strategy optimized for the organization and present a phased roadmap.',
            duration_1_2w: '1-2 Weeks',
            // Implementation Detail
            impl_overview_lead: 'Based on the strategy and design from consulting, we build the Zero Trust infrastructure and integrate security solutions for a operational system.',
            impl_overview_p1: 'Implement IAM/PAM, ZTNA, Micro-segmentation, SIEM/SOAR, and other core solutions optimized for financial IT environments.',
            impl_overview_p2: 'Ensure business continuity from pilot implementation to enterprise expansion while safely transitioning to a Zero Trust architecture.',
            stat_impl_projects: 'Deployment Projects',
            stat_impl_solutions: 'Integrated Solutions',
            stat_impl_availability: 'System Availability',
            stat_impl_avg_period: 'Avg. Deployment Period',
            // Operation Detail
            oper_overview_lead: 'Maintain system performance, respond to changing threats in real-time, and continuously optimize the system.',
            oper_overview_p1: 'Experts deeply understanding financial regulations and IT environments in South Korea provide premium operation services from SOC to policy management.',
            oper_overview_p2: 'Go beyond monitoring to maximize efficiency through intelligent threat detection and automated response (SOAR) via data analysis.',
            stat_oper_detection: 'Threat Detection Rate',
            stat_oper_uptime: 'Non-stop Management',
            // Research Detail
            res_overview_lead: 'Research global technology and develop инновационные solutions for financial companies to maintain the most advanced security posture.',
            res_overview_p1: 'ZeroTrust Lab R&D goes beyond theory to present technical implementations verifiable in real financial infra, fusing NIST/CISA and local guidelines.',
            res_overview_p2: 'Proactively research AI threat detection, PQC, and blockchain-based identity authentication to protect customer business.',
            stat_res_experts: 'Expert Researchers',
            stat_res_compliance: 'Regulatory Compliance',
            // Samples Map
            samples: {
                'Status Analysis Report': 'Quantitative evaluation data of the organization\'s current security level across 7 core areas. It visualizes limitations of legacy perimeter models and potential risk paths, including Gap analysis based on financial regulatory guidelines.',
                'Network Diagram': 'Target architecture design reflecting logical boundaries based on user identity. It defines micro-segmentation for internal traffic control and ZTNA links, visualizing flows for safe cloud/remote access.',
                'Project Plan': 'Master plan including Zero Trust goals, WBS, resource allocation, and deliverables. It is a professional execution guide with migration strategy for business continuity, ROI analysis, and regulatory review.',
                'Risk Assessment Report': 'Identifies technical/managerial security risks during transition and assigns priorities. Lists control measures to minimize residual risk and vulnerability analysis for major asset access control.',
                'Implementation Roadmap': '4-stage execution strategy (foundation, core, advanced, optimization) based on maturity. Includes timeline of technologies (IAM, ZTNA) and business process changes, flexible to policy changes.',
                'Detailed Design Document': 'Technical requirements and solution interactions for Zero Trust architecture. Includes physical/logical placement of PEP/PDP, interface specs, and security protocol designs.',
                'Operational Manual': 'Guide for daily inspections and policy updates for efficient operation. Includes admin permission standards and audit log analysis methodology to ensure technical proficiency of personnel.'
            }
        },
        jp: {
            nav_home: 'ホーム',
            nav_about: '会社紹介',
            nav_services: 'サービス',
            nav_solutions: 'ソリューション',
            nav_insights: 'ZT Insights',
            nav_process: 'プロセス',
            nav_contact: 'お問い合わせ',
            page_title: 'ZeroTrust Lab - 金融圏ゼロトラストアーキテクチャ専門研究所',
            meta_desc: 'ZeroTrust Lab - 金融機関のためのゼロトラストアーキテクチャ専門研究所。コンサルティング、システム構築、運営支援までワンストップサービスを提供',
            // Hero
            hero_badge: 'Never Trust, Always Verify',
            hero_title: '金融圏ゼロトラストの始まり',
            hero_subtitle: '金融機関向けのゼロトラストアーキテクチャの研究、コンサルティング、構築、および運用支援。<br>次世代のセキュリティパラダイムでデジタルトランスフォーメーションを安全に実現します。',
            btn_consult: '無料相談を申し込む',
            btn_more: 'サービスを見る',
            title_consulting: 'セキュリティコンサル',
            title_implementation: 'システム構築',
            title_operation: '運用支援',
            title_research: '研究開発',
            title_insights: 'ZT Insights',
            insights_subtitle: 'NotebookLMが分析した最新のゼロトラストグローバルトレンドおよび学術資料',
            news_title: 'Latest & Global News',
            news_subtitle: '国内外の主要なゼロトラスト導入事例および政策動向',
            paper_title: 'Research & Whitepapers',
            paper_subtitle: '詳細な技術分析および学術的研究成果',
            // Section Titles
            section_about_title: '会社紹介',
            section_about_subtitle: '金融圏トップレベルのゼロトラストセキュリティ専門企業',
            section_services_title: 'サービス',
            section_services_subtitle: 'コンサルティングから運営まで、ワンストップのゼロトラストサービス',
            section_solutions_title: 'ソリューション',
            section_solutions_subtitle: '金融圏に最適化されたゼロトラストセキュリティソリューション',
            section_process_title: 'プロセス',
            section_process_subtitle: '体系的かつ検証済みのゼロトラスト導入手順',
            section_contact_title: 'お問い合わせ',
            section_contact_subtitle: 'ゼロトラストアーキテクチャ導入のための第一歩を踏み出しましょう',
            // About Detail
            about_vision_title: '私たちのビジョン',
            about_vision_desc: '金融圏ゼロトラストアーキテクチャの先導企業として、安全で信頼できるデジタル金融環境を構築します。',
            about_mission_title: '私たちのミッション',
            about_mission_desc: '最新のセキュリティ技術と金融圏の専門性を組み合わせ、お客様のデジタルトランスフォーメーションを安全に支援します。',
            about_value_title: 'コアバリュー',
            about_value_desc: '専門性、信頼性、革新性に基づき、お客様中心のカスタマイズされたセキュリティソリューションを提供します。',
            // Service Features
            feat_maturity_eval: 'セキュリティ成熟度評価',
            feat_risk_anal: 'リスク分析および評価',
            feat_compl_anal: 'コンプライアンス分析',
            feat_arch_design: 'アーキテクチャ設計',
            feat_iam_pam: 'IAM/PAM 構築',
            feat_ztna_impl: 'ZTNA 実装',
            feat_micro_seg: 'マイクロセグメンテーション',
            feat_siem_soar: 'SIEM/SOAR 統合',
            feat_soc_oper: '24/7 SOC 運用',
            feat_threat_resp: '脅威検知および対応',
            feat_perf_mon: 'パフォーマンス監視',
            feat_reg_audit: '定期点検および改善',
            feat_zt_research: 'ゼロトラスト研究',
            feat_sec_tech: 'セキュリティ技術開発',
            feat_auto_tools: '自動化ツール開発',
            feat_whitepaper: '白書およびガイド',
            btn_view_detail: '詳細を見る →',
            badge_popular: '人気',
            // Service Detail
            service_consult_desc: '現状分析、Gap分析、ゼロトラスト戦略の策定およびロードマップの設計',
            service_impl_desc: 'ゼロトラストインフラの構築、セキュリティソリューションの統合および構築',
            service_oper_desc: '24/7セキュリティモニタリング、インシデント対応および継続的な改善',
            service_rd_desc: '最新のセキュリティ技術研究、金融圏特化ソリューション開発',
            // Solutions Detail
            sol_id_title: '身元管理 (Identity)',
            sol_id_desc: 'すべてのアクセスは強力な認証を経る必要があります。ユーザー、デバイス、アプリケーションの身元を中心にセキュリティポリシーを策定します。',
            sol_id_tech1_title: 'IAM (Identity and Access Management)',
            sol_id_tech1_desc: 'Okta, Azure AD, Ping Identity, ForgeRock',
            sol_id_tech1_li1: 'Single Sign-On (SSO)',
            sol_id_tech1_li2: 'Multi-Factor Authentication (MFA)',
            sol_id_tech1_li3: 'ロールベースアクセス制御 (RBAC)',
            sol_id_tech2_title: 'PAM (Privileged Access Management)',
            sol_id_tech2_desc: 'CyberArk, BeyondTrust, HashiCorp Vault',
            sol_id_tech2_li1: '特権アカウント管理',
            sol_id_tech2_li2: 'セッションモニタリングおよび録画',
            sol_id_tech2_li3: 'ジャストインタイム権限付与',
            sol_dev_title: 'デバイスセキュリティ (Devices)',
            sol_dev_desc: 'すべてのデバイスのセキュリティ状態を継続的に評価し、未認可または脆弱なデバイスのアクセスを遮断します。',
            sol_dev_tech1_title: 'EDR/XDR',
            sol_dev_tech1_desc: 'CrowdStrike Falcon, SentinelOne, Cortex XDR',
            sol_dev_tech1_li1: 'リアルタイムの脅威検知および対応',
            sol_dev_tech1_li2: '振る舞いベースの分析',
            sol_dev_tech1_li3: '自動隔離および復旧',
            sol_dev_tech2_title: 'MDM/UEM',
            sol_dev_tech2_desc: 'VMware Workspace ONE, Microsoft Intune',
            sol_dev_tech2_li1: 'デバイスの登録と管理',
            sol_dev_tech2_li2: 'ポリシーの配布と強制',
            sol_dev_tech2_li3: 'リモートワイプ',
            sol_net_title: 'ネットワークセキュリティ (Network)',
            sol_net_desc: 'ネットワークの場所に依存せずセキュリティポリシーを適用し、マイクロセグメンテーションで横移動を遮断します。',
            sol_net_tech1_title: 'ZTNA (Zero Trust Network Access)',
            sol_net_tech1_desc: 'Zscaler, Palo Alto Prisma Access, Cloudflare',
            sol_net_tech1_li1: 'アプリケーションレベルのアクセス制御',
            sol_net_tech1_li2: 'VPN代替',
            sol_net_tech1_li3: 'コンテキストベースのアクセス方針',
            sol_net_tech2_title: 'マイクロセグメンテーション',
            sol_net_tech2_desc: 'VMware NSX, Cisco ACI, Illumio',
            sol_net_tech2_li1: 'ワークロード間のトラフィック制御',
            sol_net_tech2_li2: '東西トラフィックの可視化',
            sol_net_tech2_li3: 'ポリシーベースのセグメンテーション',
            sol_app_title: 'アプリケーションセキュリティ (Application)',
            sol_app_desc: 'アプリケーションレベルでセキュリティポリシーを適用し、マイクロサービス間の通信を保護します。',
            sol_app_tech1_title: 'APIゲートウェイおよびセキュリティ',
            sol_app_tech1_desc: 'Kong Gateway, Apigee, AWS API Gateway',
            sol_app_tech1_li1: 'API認証および認可',
            sol_app_tech1_li2: 'Rate Limiting',
            sol_app_tech1_li3: 'API脅威検知',
            sol_app_tech2_title: 'WAF (Web Application Firewall)',
            sol_app_tech2_desc: 'Cloudflare WAF, AWS WAF, F5 Advanced WAF',
            sol_app_tech2_li1: 'OWASP Top 10 防御',
            sol_app_tech2_li2: 'DDoS防御',
            sol_app_tech2_li3: 'Bot管理',
            sol_data_title: 'データセキュリティ (Data)',
            sol_data_desc: 'データ中心のセキュリティにより、データの分類およびライフサイクルを管理します。',
            sol_data_tech1_title: 'DLP (Data Loss Prevention)',
            sol_data_tech1_desc: 'Symantec DLP, McAfee DLP, Forcepoint',
            sol_data_tech1_li1: 'データの探索と分類',
            sol_data_tech1_li2: 'データ流出の検知と遮断',
            sol_data_tech1_li3: 'ポリシーベースの暗号化',
            sol_data_tech2_title: 'データ暗号化',
            sol_data_tech2_desc: 'Thales CipherTrust, AWS KMS, Azure Key Vault',
            sol_data_tech2_li1: '保存データ暗号化',
            sol_data_tech2_li2: '転送データ暗号化',
            sol_data_tech2_li3: 'キー管理',
            sol_vis_title: '可視化および分析 (Visibility & Analytics)',
            sol_vis_desc: 'すべての活動に対するリアルタイムの可視性を確保し、異常な振る舞いを検知します。',
            sol_vis_tech1_title: 'SIEM',
            sol_vis_tech1_desc: 'Splunk, IBM QRadar, Microsoft Sentinel',
            sol_vis_tech1_li1: 'ログ収集と正規化',
            sol_vis_tech1_li2: 'リアルタイム相関分析',
            sol_vis_tech1_li3: '脅威検知ルール',
            sol_vis_tech2_title: 'UEBA',
            sol_vis_tech2_desc: 'Exabeam, Securonix, Gurucul',
            sol_vis_tech2_li1: 'ベースライン振る舞い分析',
            sol_vis_tech2_li2: '異常振る舞い検知',
            sol_vis_tech2_li3: '内部者脅威検知',
            sol_auto_title: '自動化およびオーケストレーション (Automation)',
            sol_auto_desc: 'セキュリティポリシーの自動化された適用とインシデント対応の自動化を実現します。',
            sol_auto_tech1_title: 'SOAR',
            sol_auto_tech1_desc: 'Palo Alto XSOAR, Splunk Phantom, IBM Resilient',
            sol_auto_tech1_li1: 'プレイブック自動化',
            sol_auto_tech1_li2: 'インシデント対応オーケストレーション',
            sol_auto_tech1_li3: '脅威インテリジェンス統合',
            sol_auto_tech2_title: 'DevSecOps',
            sol_auto_tech2_desc: 'GitLab CI/CD, Jenkins, GitHub Actions',
            sol_auto_tech2_li1: '自動化されたセキュリティテスト',
            sol_auto_tech2_li2: 'コンテナイメージスキャン',
            sol_auto_tech2_li3: 'ポリシーベースの配布',
            tab_identity: '身元管理',
            tab_device: 'デバイス',
            tab_network: 'ネットワーク',
            tab_application: 'アプリ',
            tab_data: 'データ',
            tab_visibility: '可視性',
            tab_automation: '自動化',
            // Process Detail
            proc_step1_title: '現状分析および評価',
            proc_step1_desc: '現状調査およびセキュリティ成熟度評価によるGap分析',
            proc_step2_title: '戦略立案および設計',
            proc_step2_desc: '目標アーキテクチャの設計および構築ロードマップの策定',
            proc_step3_title: '構築および実装',
            proc_step3_desc: '段階的なソリューション導入およびアーキテクチャの実装',
            proc_step4_title: '運営移管および安定化',
            proc_step4_desc: '運用安定化の支援および専門チームへの移管',
            proc_step5_title: '継続的な改善',
            proc_step5_desc: 'セキュリティポリシーの最適化および定期的な技術アップデート',
            proc_step1_li1: '現状調査 (As-Is 分析)',
            proc_step1_li2: '成熟度評価',
            proc_step1_li3: 'Gap 分析とリスク評価',
            proc_step1_li4: 'コンプライアンス確認',
            proc_step2_li1: 'ゼロトラスト戦略策定',
            proc_step2_li2: '目標アーキテクチャ設計',
            proc_step2_li3: 'ソリューション選定',
            proc_step2_li4: '実装計画の立案',
            proc_step3_li1: 'パイロット運用',
            proc_step3_li2: '段階的な拡大展開',
            proc_step3_li3: '領域別の実装',
            proc_step3_li4: '統合テストと検証',
            proc_step4_li1: '運用チームへの移管',
            proc_step4_li2: '安定化支援',
            proc_step4_li3: '成果の測定',
            proc_step4_li4: '担当者トレーニング',
            proc_step5_li1: '定期的な監査',
            proc_step5_li2: 'ポリシーと改善プロセス',
            proc_step5_li3: '最新技術の適用',
            proc_step5_li4: '意識向上プログラム',
            // Service Detail Page Contents
            consult_subtitle: '金融機関のゼロトラストアーキテクチャ導入のための専門的なコンサルティング',
            consult_overview_title: 'ゼロトラストセキュリティコンサルティングとは？',
            impl_subtitle: 'ゼロトラストインフラの構築およびセキュリティソリューションの統合実装',
            impl_overview_title: 'ゼロトラストシステム構築とは？',
            oper_subtitle: '24/7の隙間のないモニタリングと迅速なインシデント対応',
            oper_overview_title: '持続可能なゼロトラストセキュリティ運用',
            research_subtitle: 'グローバル最先端技術の研究と金融圏に最適化されたガイドラインの開発',
            research_overview_title: 'セキュリティの未来を設計するゼロトラスト研究所',
            // Stat Labels
            stat_consult_proj: '金融圏コンサルプロジェクト',
            stat_cust_sat: '顧客満足度',
            stat_deliverables: '専門成果物',
            stat_monitoring: '常時モニタリング',
            stat_resp_time: '平均対応時間',
            stat_whitepapers: '発行白書',
            stat_patents: '保有特許',
            // Hero Stats
            stat_projects: '金融圏プロジェクト',
            stat_availability: 'システム可用性',
            stat_security: 'セキュリティ監視',
            // Contact Detail
            contact_company_name: 'ZeroTrust Lab',
            contact_address_label: '住所',
            contact_address_val: '東京都港区(サンプル住所)<br>ゼロトラストタワー 10階',
            contact_phone_label: '電話',
            contact_email_label: 'メール',
            contact_hours_label: '営業時間',
            contact_hours_val: '平日 09:00 - 18:00<br>週末および祝日休み',
            // Form Detail
            form_company: '会社名 *',
            form_name: '担当者名 *',
            form_position: '役職',
            form_email: 'メールアドレス *',
            form_phone: '連絡先 *',
            form_service: '関心のあるサービス *',
            form_select_placeholder: '選択してください',
            form_opt_consulting: 'セキュリティコンサルティング',
            form_opt_implementation: 'システム構築',
            form_opt_operation: '運営支援',
            form_opt_research: '研究開発',
            form_opt_all: '全サービス',
            form_message: 'お問い合わせ内容 *',
            form_submit: '相談を申し込む',
            // Implementation Service Keys
            label_impl_areas: '構築領域',
            subtitle_impl_areas: 'ゼロトラスト7大核心領域別システム構築',
            impl_area1_title: '身元およびアクセス管理',
            impl_area1_desc: 'すべてのユーザーとデバイスの身元を中央で管理し、強力な認証と詳細な権限制御を実装します。',
            impl_area2_title: 'ネットワークセキュリティ',
            impl_area2_desc: 'VPNを代替するZTNAとマイクロセグメンテーションでネットワークレベルのゼロトラストを実現します。',
            impl_area3_title: 'エンドポイントセキュリティ',
            impl_area3_desc: 'すべてのデバイスの詳細なポスチャを評価し、信頼できないデバイスのアクセスを制限します。',
            impl_area4_title: '可視性と分析',
            impl_area4_desc: 'すべてのセキュリティイベントを統合的に収集・分析し、リアルタイムの脅威検知・対応体系を構築します。',
            label_impl_process: '構築プロセス',
            subtitle_impl_process: '体系的な6段階構築方法論',
            impl_step1_title: '構築計画の策定',
            duration_2_3w: '2-3週間',
            impl_step1_desc: 'コンサルティング結果に基づき詳細な構築計画を策定し、プロジェクト管理体系を確立します。',
            impl_act_plan_title: 'プロジェクト計画',
            impl_act_design_title: '技術設計',
            impl_act_env_title: '環境準備',
            impl_act_team_title: 'チーム構成',
            impl_step2_title: 'パイロット実装',
            duration_4_6w: '4-6週間',
            impl_step2_desc: '限定された範囲でパイロットを実装し、設計を検証して問題を事前に特定します。',
            impl_step3_title: 'インフラ構築',
            duration_6_10w: '6-10週間',
            impl_step3_desc: 'ゼロトラストアーキテクチャの基盤となるインフラを構築します。',
            impl_step4_title: 'ソリューション統合',
            duration_8_12w: '8-12週間',
            impl_step4_desc: '各セキュリティソリューションを統合し、既存システムと連携させて統合セキュリティ体系を完成させます。',
            impl_step5_title: '全社拡大適用',
            duration_8_16w: '8-16週間',
            impl_step5_desc: 'パイロット検証を完了したシステムを全社に拡大適用します。',
            impl_step6_title: 'テストと検証',
            impl_step6_desc: '構築されたシステムの機能、性能、セキュリティを総合的にテストし検証します。',
            label_tech_stack: '主要技術スタック',
            subtitle_tech_stack: '検証済みのエンタープライズ級セキュリティソリューション',
            label_impl_cases: '構築事例',
            subtitle_impl_cases: '金融圏ゼロトラスト構築リファレンス',
            cta_impl_title: 'ゼロトラストシステムの構築を開始しましょう',
            cta_impl_subtitle: 'ZeroTrust Labの専門エンジニアが貴社のセキュリティインフラを構築します',
            // Operation Service Keys
            label_oper_models: '主要運用モデル',
            subtitle_oper_models: '顧客環境に最適化された柔軟な運用支援',
            oper_model1_title: '統合セキュリティオペレーションセンター(SOC)運用',
            oper_model1_desc: '中央集中型の統合セキュリティオペレーションセンターを通じて、社内のセキュリティイベントを統合的に収集し、リアルタイムで脅威を分析します。',
            oper_model2_title: 'インシデント対応(CERT)',
            oper_model2_desc: 'セキュリティ事故発生時に即座に対応チームを投入し、被害を最小限に抑え、原因を究明して再発を防止します。',
            oper_model3_title: 'セキュリティポリシーおよび設定管理',
            oper_model3_desc: 'ゼロトラストの核心であるIAM、ZTNAポリシーをビジネスの変化に合わせてリアルタイムで更新・管理します。',
            oper_model4_title: '定期点検および報告',
            oper_model4_desc: 'システムの健全性を定期的に点検し、セキュリティ成熟度の変化推移を分析して経営陣への報告をサポートします。',
            label_oper_process: '運用プロセス',
            subtitle_oper_process: '継続的な改善のための運用ライフサイクル',
            oper_phase1_title: '常時モニタリングおよび分析',
            label_realtime: 'リアルタイム',
            oper_phase1_desc: 'すべてのエンドポイント、ネットワーク、ユーザーの振る舞いに関するデータを収集し、異常の兆候を検知します。',
            label_major_oper_deliverables: '主要管理成果物',
            oper_phase2_title: '脅威対応および解消',
            label_on_incident: '状況発生時',
            oper_phase2_desc: '検知された脅威の優先順位を決定し、事前に定義されたプレイブックに従って自動または手動の対応を実施します。',
            oper_phase3_title: 'システムの最適化および高度化',
            label_quarterly: '四半期ごと',
            oper_phase3_desc: '運用中に特定された非効率的なポリシーを修正し、セキュリティ脅威のトレンドを反映して検知ルールを高度化します。',
            cta_oper_title: '完璧なセキュリティ運用は専門家にお任せください',
            cta_oper_subtitle: 'ZeroTrust Labの専門運用チームが365日貴社のインフラを守ります',
            btn_oper_consult: '運用相談を申し込む',
            // Research Service Keys
            label_res_areas: '核心研究領域',
            subtitle_res_areas: '将来のセキュリティ競争力のための戦略的技術確保',
            res_area1_title: '新技術の技術検証(PoC)',
            res_area1_desc: 'グローバルセキュリティベンダーの最新ソリューションを金融環境でテストし、最適な組み合わせを見つけ出して技術検証報告書を発行します。',
            res_area2_title: 'グローバルトレンド分析',
            res_area2_desc: '四半期ごとにグローバルなゼロトラスト導入動向と最新の侵害パターンを分析し、顧客に定期的なブリーフィングを提供します。',
            res_area3_title: 'オープンソース/自動化ツールの開発',
            res_area3_desc: 'セキュリティ運用の効率を高めるためのカスタム自動化スクリプトやオープンソースベースのセキュリティツールを独自に開発します。',
            res_area4_title: 'ガイドラインおよび標準の策定',
            res_area4_desc: '金融圏の特性を反映したゼロトラストアーキテクチャの設計指針と運用ガイドラインを作成し、標準化をリードします。',
            label_res_results: '研究成果物',
            subtitle_res_results: 'ZeroTrust Labが提供する専門的な知識資産',
            res_cat1_title: '技術白書およびリサーチ',
            res_cat2_title: '実装ガイドライン',
            cta_res_title: '新しい技術の導入にお悩みですか？',
            cta_res_subtitle: 'ZeroTrust Labの研究データと専門家インサイトを通じて、明確な答えを見つけてください',
            btn_res_consult: 'リサーチ相談を申し込む',
            // Insights Detail
            news_1_title: '[2025レポート] 次世代セキュリティ「哲学」から「アーキテクチャ」へ完成されるZero Trust',
            news_1_desc: '国家網セキュリティ体系(N2SF)とガイドライン2.0が国内のセキュリティ産業に及ぼす影響と実際の構築事例分析。',
            news_2_title: '2025ゼロトラスト実証事業の拡大：6つのコンソーシアムを選定',
            news_2_desc: 'AIクラウドセキュリティ、量子耐性暗号(PQC)などの次世代セキュリティ技術を融合した導入実証事業の詳細ズームイン。',
            news_3_title: 'Zero Trust in Government: 2025 Market Trends',
            news_3_desc: '米国国防総省(DoD)のロードマップと政府機関のゼロトラストフレームワーク採用の現状、およびAIの役割。',
            paper_1_title: 'Redefining Security Paradigms in the Digital Age',
            paper_1_desc: 'DALL-EおよびAI技術が統合されたコネクテッドカー内の新技術採用とゼロトラスト原則の実証的研究。',
            paper_2_title: 'Benefits of ZT Architecture: 2025 Complete Guide',
            paper_2_desc: '平均17.4%の年間成長率を記録するゼロトラスト市場の規模と、運用効率・コスト削減効果の分析ガイド。',
            // Tags
            tag_global_trend: 'グローバルトレンド',
            tag_research_paper: '研究論文',
            tag_whitepaper: '白書',
            tag_whitepaper_small: 'Whitepaper',
            btn_read_original: '原文を読む ➔',
            footer_desc: 'ZeroTrust Labは、デジタル信頼社会をリードするゼロトラストアーキテクチャ専門の研究機関です。',
            footer_services: 'サービス',
            footer_company: '会社',
            footer_contact: 'お問い合わせ',
            footer_logo_text: 'ZeroTrust Lab',
            footer_privacy: '個人情報処理方針',
            footer_terms: '利用規約',
            footer_address: '東京都新宿区西新宿2-8-1 (Sample Address)',
            copyright: '&copy; 2026 ZeroTrust Lab. All rights reserved.',
            // Messages
            msg_fill_required: '必須項目をすべて入力してください。',
            msg_submit_success: 'お問い合わせを受け付けました。まもなくご連絡いたします。',
            msg_server_error: 'サーバーエラーが発生しました。',
            modal_sample_title: '成果物サンプル',
            modal_confirm: '確認',
            modal_default_template: '組織の標準テンプレートサンプルです。<br><br> ZeroTrust Labは、金融セキュリティガイドラインおよび国際標準に準拠した専門的な成果物を保証します。'
        }
    };

    let currentLang = 'ko';

    const updateLanguage = (lang) => {
        currentLang = lang;
        document.querySelectorAll('[data-i18n]').forEach(el => {
            const key = el.getAttribute('data-i18n');
            if (translations[lang] && translations[lang][key]) {
                if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
                    el.placeholder = translations[lang][key];
                } else if (key.includes('_html') || key === 'copyright' || el.classList.contains('allow-html')) {
                    el.innerHTML = translations[lang][key];
                } else {
                    el.textContent = translations[lang][key];
                }
            }
        });

        // Update active button
        document.querySelectorAll('.lang-btn').forEach(btn => {
            btn.classList.toggle('active', btn.getAttribute('data-lang') === lang);
        });

        localStorage.setItem('zt-lang', lang);
        // SEO & Metadata update
        document.title = translations[lang].page_title || document.title;
        const metaDesc = document.querySelector('meta[name="description"]');
        if (metaDesc && translations[lang].meta_desc) {
            metaDesc.setAttribute('content', translations[lang].meta_desc);
        }

        document.documentElement.lang = lang;
    };

    // Language switch event listener
    document.addEventListener('click', (e) => {
        if (e.target.classList.contains('lang-btn')) {
            updateLanguage(e.target.getAttribute('data-lang'));
        }
    });

    // Initial Lang Load
    const savedLang = localStorage.getItem('zt-lang') || 'ko';
    window.addEventListener('DOMContentLoaded', () => updateLanguage(savedLang));

    // ===== Utilities =====
    const throttle = (func, limit) => {
        let inThrottle;
        return function () {
            const args = arguments;
            const context = this;
            if (!inThrottle) {
                func.apply(context, args);
                inThrottle = true;
                setTimeout(() => inThrottle = false, limit);
            }
        };
    };

    const sanitizeHTML = (str) => {
        const temp = document.createElement('div');
        temp.textContent = str;
        return temp.innerHTML;
    };

    // ===== Navigation =====
    const navbar = document.getElementById('navbar');
    const mobileMenuToggle = document.getElementById('mobile-menu-toggle');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    const handleScroll = throttle(() => {
        const currentScroll = window.pageYOffset;
        if (navbar) {
            navbar.classList.toggle('scrolled', currentScroll > 50);
        }
        highlightNavigation();
    }, 100);

    window.addEventListener('scroll', handleScroll, { passive: true });

    if (mobileMenuToggle && navMenu) {
        mobileMenuToggle.addEventListener('click', () => {
            const isActive = navMenu.classList.toggle('active');
            mobileMenuToggle.setAttribute('aria-expanded', isActive);

            const spans = mobileMenuToggle.querySelectorAll('span');
            spans.forEach((span, index) => {
                if (isActive) {
                    if (index === 0) span.style.transform = 'rotate(45deg) translate(5px, 5px)';
                    if (index === 1) span.style.opacity = '0';
                    if (index === 2) span.style.transform = 'rotate(-45deg) translate(7px, -6px)';
                } else {
                    span.style.transform = '';
                    span.style.opacity = '';
                }
            });
        });
    }

    // Close menu on link click
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navMenu?.classList.remove('active');
            mobileMenuToggle?.setAttribute('aria-expanded', 'false');
        });
    });

    // ===== Smooth Scroll =====
    document.addEventListener('click', (e) => {
        const link = e.target.closest('a');
        if (!link) return;

        const href = link.getAttribute('href');
        if (href && href.startsWith('#')) {
            const target = document.querySelector(href);
            if (target) {
                e.preventDefault();
                const offsetTop = target.offsetTop - 80;
                window.scrollTo({ top: offsetTop, behavior: 'smooth' });
            }
        }
    });

    // ===== Intersection Observer (Lazy Loading & Animations) =====
    const animationObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                animationObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.15 });

    const animatedElements = document.querySelectorAll('.service-card, .process-step, .about-card, .solution-detail');
    animatedElements.forEach(el => animationObserver.observe(el));

    // ===== Tab System =====
    const tabBtns = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.tab-content');

    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const targetId = btn.getAttribute('data-tab');
            tabBtns.forEach(b => b.classList.remove('active'));
            tabContents.forEach(c => c.classList.remove('active'));

            btn.classList.add('active');
            const target = document.getElementById(targetId);
            if (target) target.classList.add('active');
        });
    });

    // ===== Form Control & Security =====
    const inquiryForm = document.getElementById('inquiry-form');
    let isSubmitting = false;

    if (inquiryForm) {
        inquiryForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            if (isSubmitting) return;

            const inputs = inquiryForm.querySelectorAll('input, select, textarea');
            let isValid = true;

            inputs.forEach(input => {
                if (input.hasAttribute('required') && !input.value.trim()) {
                    isValid = false;
                    input.classList.add('error');
                } else {
                    input.classList.remove('error');
                }
            });

            if (!isValid) {
                showNotification(translations[currentLang].msg_fill_required, 'error');
                return;
            }

            isSubmitting = true;
            const submitBtn = inquiryForm.querySelector('button[type="submit"]');
            if (submitBtn) submitBtn.disabled = true;

            try {
                // Mock API call
                console.log('Sanitized Data:', {
                    company: sanitizeHTML(document.getElementById('company')?.value),
                    name: sanitizeHTML(document.getElementById('name')?.value)
                });

                await new Promise(r => setTimeout(r, 1000));
                showNotification(translations[currentLang].msg_submit_success, 'success');
                inquiryForm.reset();
            } catch (err) {
                showNotification(translations[currentLang].msg_server_error, 'error');
            } finally {
                isSubmitting = false;
                if (submitBtn) submitBtn.disabled = false;
            }
        });
    }

    // ===== Modal Logic (Security Optimized & Enhanced Visualization) =====
    const createModal = () => {
        const modal = document.createElement('div');
        modal.id = 'sample-modal';
        modal.className = 'modal';
        modal.innerHTML = `
            <div class="modal-content">
                <span class="close-modal" aria-label="Close">&times;</span>
                <div class="modal-body">
                    <h2 id="modal-title" class="gradient-text" data-i18n="modal_sample_title">산출물 샘플</h2>
                    <div class="sample-placeholder">
                        <div class="glowing-grid"></div>
                        <i id="modal-icon">📄</i>
                        <p id="modal-desc" class="modal-text"></p>
                    </div>
                    <div class="modal-actions">
                        <button class="btn btn-primary close-modal-btn" data-i18n="modal_confirm">확인</button>
                    </div>
                </div>
            </div>
        `;
        document.body.appendChild(modal);
        return modal;
    };

    const modal = document.getElementById('sample-modal') || createModal();

    const toggleModal = (show = true) => {
        if (show) {
            modal.style.display = 'flex';
            setTimeout(() => modal.classList.add('active'), 10);
        } else {
            modal.classList.remove('active');
            setTimeout(() => modal.style.display = 'none', 300);
        }
    };

    document.addEventListener('click', (e) => {
        if (e.target.classList.contains('view-sample')) {
            const title = e.target.getAttribute('data-title') || '산출물';
            const type = e.target.getAttribute('data-type') || '📄';

            const mTitle = document.getElementById('modal-title');
            const mIcon = document.getElementById('modal-icon');
            const mDesc = document.getElementById('modal-desc');

            if (mTitle) mTitle.textContent = title;
            if (mIcon) mIcon.textContent = type;

            const samples = translations[currentLang].samples || {};
            const content = samples[title] || `<strong>${sanitizeHTML(title)}</strong> ${translations[currentLang].modal_default_template}`;

            if (mDesc) {
                mDesc.innerHTML = content;
                // Visualization dynamic class
                const placeholder = modal.querySelector('.sample-placeholder');
                if (placeholder) {
                    placeholder.className = 'sample-placeholder ' + (title === '네트워크 다이어그램' ? 'network-viz' : (title === '현황 분석 보고서' ? 'data-viz' : 'default-viz'));
                }
            }

            toggleModal(true);
        }

        if (e.target.classList.contains('close-modal') ||
            e.target.classList.contains('close-modal-btn') ||
            e.target === modal) {
            toggleModal(false);
        }
    });

    // ===== UI Notifications =====
    const showNotification = (msg, type) => {
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.textContent = msg; // Security: Use textContent

        Object.assign(notification.style, {
            position: 'fixed',
            top: '80px',
            right: '20px',
            padding: '12px 24px',
            borderRadius: '8px',
            background: type === 'success' ? '#2ecc71' : '#e74c3c',
            color: 'white',
            zIndex: '10001',
            boxShadow: '0 4px 15px rgba(0,0,0,0.2)',
            animation: 'slideIn 0.3s ease'
        });

        document.body.appendChild(notification);
        setTimeout(() => {
            notification.style.opacity = '0';
            setTimeout(() => notification.remove(), 300);
        }, 3000);
    };

    // Helper: Navigation Highlighting
    const highlightNavigation = () => {
        const sections = document.querySelectorAll('section[id]');
        const scrollY = window.pageYOffset;

        sections.forEach(current => {
            const sectionHeight = current.offsetHeight;
            const sectionTop = current.offsetTop - 100;
            const sectionId = current.getAttribute('id');
            const link = document.querySelector(`.nav-link[href="#${sectionId}"]`);

            if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
                link?.classList.add('active');
            }
        });
    };

    // Initialize
    window.addEventListener('load', () => {
        document.body.classList.add('loaded');
        console.log('%c🔒 ZeroTrust Lab - Security & Performance Optimized', 'color: #667eea; font-weight: bold;');
    });

})();
