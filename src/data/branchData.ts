export const LOGO_IMAGE_URL =
  'https://lh3.googleusercontent.com/aida/ALJJyrA-4af6PZ5yEp9ztCz7hJPyj9vgrR0HOu7e_9dImLCFFbWfV-RHyXw0MvB26hRoEeeCTD8YFBej6Cqb5QejDqaTZjGtbXFvoSDuhk73psqU4Tb3v29-j8L1LSBR1WaK5O9Lj_HqVKfuCl6wMGuoi78uBXl24-ftjd3np_WpKYXkRqEySa5LhsIPNITMytWnsdqTy7tap3qOYCgeu06ZRu5XJdgJAHBn69a_GWa4RMaW04RHMu7pLZi5lUQ';

export const BRANCH_INFO = {
  brandTitle: 'woongjin PREED',
  brandKorean: '웅진프리드라이프',
  branchName: '부천중앙',
  directorName: '전현정 본부장',
  directPhoneDisplay: '010.5687.2110',
  directPhoneHref: 'tel:01056872110',
  emergencyPhoneDisplay: '1588-3740',
  emergencyPhoneHref: 'tel:15883740',
  branchTel: '(032) 613-0263',
  branchFax: '(032) 613-0265',
  address: '부천시 소사구 경인옛로 37 힐스테이트소사역 303호',
  subwayGuide: '1호선 · 서해선 소사역 하차 후 도보 이동 가능 (힐스테이트소사역 303호)',
  visitGuide:
    '지점 방문 전 전현정 본부장 직통(010.5687.2110)으로 먼저 연락 주시면 편하게 안내해 드립니다.',
} as const;

export interface BrochureItem {
  id: string;
  kicker: string;
  title: string;
  subtitle: string;
  description: string;
  icon: string;
  phoneDisplay: string;
  phoneHref: string;
  detailHighlights: {
    label: string;
    value: string;
  }[];
  detailNotes: string[];
}

export const BROCHURE_ITEMS: BrochureItem[] = [
  {
    id: 'plan',
    kicker: '브로슈어 요약 · 01',
    title: '표준형 · 프리미엄 플랜',
    subtitle: '웅진프리드 360 / 450 / 540',
    description:
      '가족 규모와 예식에 맞춘 표준형부터 프리미엄 VIP 의전 플랜까지, 만기 환급 및 납입 조건을 투명하게 비교해 드립니다.',
    icon: 'menu_book',
    phoneDisplay: BRANCH_INFO.directPhoneDisplay,
    phoneHref: BRANCH_INFO.directPhoneHref,
    detailHighlights: [
      { label: '웅진프리드 360 (실속형)', value: '필수 장례 의전 및 전문 인력 중심 구성' },
      { label: '웅진프리드 450 (표준형)', value: '균형 잡힌 장례 용품 · 의전지도사 · 차량 지원' },
      { label: '웅진프리드 540 (프리미엄)', value: 'VIP 품격 의전 · 확대 인력 · 고급 장례 용품 포함' },
    ],
    detailNotes: [
      '만기 완납 후 장례 미이용 시 납입금 전액 환급 조건 안내 (약관 기준)',
      '가족 구성원 및 친인척 양도·양수 가능 여부 상세 상담',
      '물가 변동과 무관하게 계약 당시 약정 서비스 그대로 제공',
    ],
  },
  {
    id: 'ceremony',
    kicker: '브로슈어 요약 · 02',
    title: '맞춤 의전 및 전환 서비스',
    subtitle: '종교별 의전 · 전문 인력 · 리무진',
    description:
      '기독교·천주교·불교·일반식 한지궁중대렴, 의전지도사 및 관리사 지원, 고인 전용 리무진·유족 버스까지 맞춤형으로 구성됩니다.',
    icon: 'diversity_3',
    phoneDisplay: BRANCH_INFO.directPhoneDisplay,
    phoneHref: BRANCH_INFO.directPhoneHref,
    detailHighlights: [
      { label: '종교별 맞춤 예식', value: '기독교 · 천주교 · 불교 · 전통 일반식 선택' },
      { label: '전문 의전 인력', value: '국가공인 장례지도사 및 전문 의전관리사 파견' },
      { label: '전용 차량 지원', value: '고인 전용 리무진 및 유족 전용 대형 버스 배차' },
    ],
    detailNotes: [
      '전통 한지궁중대렴 및 고인 메이크업 등 정성 어린 수시·염습 진행',
      '웨딩 · 크루즈 여행 · 어학연수 등 라이프케어 전환 서비스 안내 가능',
      '예식 규모에 따른 빈소 제단 및 장례용품 맞춤 조율',
    ],
  },
  {
    id: 'emergency',
    kicker: '브로슈어 요약 · 03',
    title: '24시간 긴급 출동 안내',
    subtitle: '연중무휴 즉시 접수 1588-3740',
    description:
      '임종 직후 당황스러운 순간에도 24시간 긴급 접수 시 의전팀장이 신속히 출동하여 장례식장 안치와 초기 절차를 도와드립니다.',
    icon: 'local_shipping',
    phoneDisplay: BRANCH_INFO.emergencyPhoneDisplay,
    phoneHref: BRANCH_INFO.emergencyPhoneHref,
    detailHighlights: [
      { label: '긴급 접수 센터', value: '1588-3740 (365일 24시간 연중무휴)' },
      { label: '전담 본부장 직통', value: '010.5687.2110 (부천중앙 전현정 본부장)' },
      { label: '초기 현장 대응', value: '앰뷸런스 연계 이송 · 빈소 예약 · 안치 동행' },
    ],
    detailNotes: [
      '병원 임종 시 사망진단서 발급 및 이송 차량 배정 즉시 안내',
      '자택 임종 시에도 긴급 출동하여 관내 병원·장례식장 안치 지원',
      '미가입 상태에서도 긴급 장례 접수 및 즉시 상담 가능',
    ],
  },
  {
    id: 'membership',
    kicker: '브로슈어 요약 · 04',
    title: '사전 상담 및 멤버십 안내',
    subtitle: '부천중앙 전현정 본부장 전담',
    description:
      '부모님 상조 준비, 직영 장례식장 빈소 할인, 제휴 혜택 등 궁금한 사항을 부담 없이 1:1 전화 상담으로 확인하실 수 있습니다.',
    icon: 'support_agent',
    phoneDisplay: BRANCH_INFO.directPhoneDisplay,
    phoneHref: BRANCH_INFO.directPhoneHref,
    detailHighlights: [
      { label: '1:1 맞춤 사전 상담', value: '가족 수·희망 장지·예산에 맞춘 상품 설계' },
      { label: '직영 장례식장 혜택', value: '전국 프리드라이프 직영 장례식장 우대 안내' },
      { label: '멤버십 제휴 서비스', value: '건강검진 · 리조트 · 라이프 케어 멤버십 혜택' },
    ],
    detailNotes: [
      '복잡한 가입 절차나 불필요한 방문 없이 전화로 편하게 비교 상담',
      '기존 타사 상조 비교 및 합리적인 준비 플랜 안내',
      '부천 · 인천 · 수도권 및 전국 어디서나 동일한 의전 품질 보장',
    ],
  },
];

export interface ProcessStep {
  step: number;
  title: string;
  description: string;
}

export const PROCESS_STEPS: ProcessStep[] = [
  {
    step: 1,
    title: '전화 · 긴급 접수',
    description:
      '24시간 긴급 접수(1588-3740) 또는 전현정 본부장 직통(010.5687.2110)으로 즉시 연결합니다.',
  },
  {
    step: 2,
    title: '맞춤 안내 및 배정',
    description:
      '가족 상황과 희망 예식에 맞춘 플랜을 안내하고 전담 의전지도사를 즉시 배정합니다.',
  },
  {
    step: 3,
    title: '현장 지원 및 사후 안내',
    description:
      '빈소 세팅부터 발인, 화장·장지 예약 및 사후 행정 절차까지 빈틈없이 동행합니다.',
  },
];
