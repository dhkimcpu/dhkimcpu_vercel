export const GOOGLE_FORM_EDIT_URL =
  'https://docs.google.com/forms/d/1ANDQU9WZujXuvOSei37E5OdkDszs8l9Wd17qKEzh7Bg/edit';

export const GOOGLE_FORM_EMBED_URL =
  'https://docs.google.com/forms/d/e/1FAIpQLSc6Pid8PkhqiN6YSrLPTxmZxAsRdtFxjffdio0oSLT1Gsn_Yg/viewform?embedded=true';

export interface BeanItem {
  number: string;
  roastProfile: string;
  name: string;
  subtitle: string;
  description: string;
  notes: string[];
  isSignature?: boolean;
}

export const SPECIALTY_BEANS: BeanItem[] = [
  {
    number: 'NO.01',
    roastProfile: 'LIGHT · FLORAL',
    name: 'ETHIOPIA Yirgacheffe',
    subtitle: '아침의 숨결',
    description: '자스민·베르가못·흰 꽃의 산뜻한 향과 맑은 여운.',
    notes: ['자스민', '베르가못', '흰 꽃'],
  },
  {
    number: 'NO.02',
    roastProfile: 'MEDIUM · JUICY',
    name: 'KENYA AA Nyeri',
    subtitle: '깊은 오후',
    description: '블랙커런트의 생동감 있는 산미와 다크초콜릿의 깊은 여운.',
    notes: ['블랙커런트', '다크초콜릿'],
  },
  {
    number: 'NO.03',
    roastProfile: 'MEDIUM · NUTTY',
    name: 'BRAZIL Cerrado',
    subtitle: '고요한 낮',
    description: '로스팅한 헤이즐넛의 고소함과 부드러운 밀크초콜릿의 조화.',
    notes: ['헤이즐넛', '밀크초콜릿'],
  },
  {
    number: 'NO.04',
    roastProfile: 'SIGNATURE',
    name: 'COLOMBIA Huila',
    subtitle: '부드러운 밤',
    description: '우아한 아로마와 균형 잡힌 단맛이 어우러지는 시그니처 원두.',
    notes: ['LIGHT · ELEGANT', '밸런스'],
    isSignature: true,
  },
];

export interface FlavorMetric {
  label: string;
  level: string;
  percent: number;
  highlight?: boolean;
}

export interface SignatureLatte {
  id: string;
  index: string;
  shortName: string;
  fullName: string;
  chapterLabel: string;
  badgeText?: string;
  description: string;
  moods: string[];
  image: string;
  flavors: FlavorMetric[];
}

export const SIGNATURE_LATTES: SignatureLatte[] = [
  {
    id: 'forest-dawn',
    index: '01',
    shortName: '01 새벽의 숲속',
    fullName: '새벽의 숲속 라떼',
    chapterLabel: 'CHAPTER 01 · MAIN SIGNATURE',
    badgeText: 'Best Seller',
    description:
      '코끝을 스치는 시더우드의 향, 혀끝에 잠시 머무는 소나무의 여운. 감성 블렌드 에스프레소가 스팀 밀크와 만나 숲의 새벽 공기처럼 맑은 균형을 완성합니다.',
    moods: ['01 스트레스 완화', '02 리프레시'],
    image: '/images/gamsung/latte_1.jpg',
    flavors: [
      { label: '시더우드', level: 'HIGH', percent: 88, highlight: true },
      { label: '소나무', level: 'MED+', percent: 72 },
      { label: '로스팅 원두', level: 'MED', percent: 60 },
      { label: '벨벳 스팀밀크', level: 'MED', percent: 62 },
      { label: '바디감', level: 'LIGHT', percent: 44 },
    ],
  },
  {
    id: 'jeju-salt',
    index: '02',
    shortName: '02 제주 솔트',
    fullName: '제주도 푸른밤 솔트 라떼',
    chapterLabel: 'CHAPTER 02 · SEASONAL SEA',
    description:
      '제주의 깊은 밤바다를 닮은 청량한 빛깔 위에 은은한 천일염 크림과 진한 에스프레소를 레이어드해 단짠의 균형감을 완성했습니다.',
    moods: ['01 여행의 여운', '02 부드러운 단짠'],
    image: '/images/gamsung/latte_2.jpg',
    flavors: [
      { label: '제주 천일염', level: 'HIGH', percent: 84, highlight: true },
      { label: '바닐라 크림', level: 'MED+', percent: 76 },
      { label: '로스팅 원두', level: 'MED+', percent: 70 },
      { label: '벨벳 스팀밀크', level: 'MED', percent: 58 },
      { label: '바디감', level: 'MED+', percent: 68 },
    ],
  },
  {
    id: 'custom-gamsung',
    index: '03',
    shortName: '03 나만의 감성',
    fullName: '나만의 감성 라떼',
    chapterLabel: 'CHAPTER 03 · CUSTOM BLEND',
    badgeText: 'Customize',
    description:
      '오늘의 기분에 맞춰 4종의 스페셜티 원두와 우유·오트밀크·바닐라빈 시럽을 조합해 나만의 취향으로 완성하는 맞춤형 시그니처 라떼입니다.',
    moods: ['01 취향 맞춤', '02 데일리 밸런스'],
    image: '/images/gamsung/latte_3.jpg',
    flavors: [
      { label: '원두 아로마', level: 'HIGH', percent: 86, highlight: true },
      { label: '밀크 텍스처', level: 'HIGH', percent: 82 },
      { label: '자연 단맛', level: 'MED', percent: 56 },
      { label: '로스팅 여운', level: 'MED+', percent: 74 },
      { label: '바디감', level: 'MED', percent: 64 },
    ],
  },
  {
    id: 'raspberry-cream',
    index: '04',
    shortName: '04 산딸기 크림',
    fullName: '산딸기 연유크림 라떼',
    chapterLabel: 'CHAPTER 04 · BERRY VELVET',
    description:
      '직접 졸인 산딸기 콩포트의 상큼한 과즙과 부드러운 연유 크림이 만나 디저트처럼 기분 좋은 달콤함을 선사합니다.',
    moods: ['01 달콤한 휴식', '02 오후의 활력'],
    image: '/images/gamsung/latte_4.jpg',
    flavors: [
      { label: '산딸기 과즙', level: 'HIGH', percent: 90, highlight: true },
      { label: '연유 크림', level: 'MED+', percent: 78 },
      { label: '산미 밸런스', level: 'MED+', percent: 70 },
      { label: '밀크 바디', level: 'MED', percent: 62 },
      { label: '여운', level: 'SWEET', percent: 75 },
    ],
  },
  {
    id: 'afternoon-tea',
    index: '05',
    shortName: '05 오후의 홍차',
    fullName: '한가로운 오후의 홍차라떼',
    chapterLabel: 'CHAPTER 05 · TEA INFUSION',
    description:
      '저온으로 천천히 우려낸 얼그레이 찻잎의 베르가못 향과 부드러운 스팀 밀크가 어우러져 나른한 오후를 차분하게 채워줍니다.',
    moods: ['01 차분한 집중', '02 깊은 티 아로마'],
    image: '/images/gamsung/latte_5.jpg',
    flavors: [
      { label: '얼그레이 향', level: 'HIGH', percent: 88, highlight: true },
      { label: '베르가못', level: 'MED+', percent: 76 },
      { label: '우유 질감', level: 'MED+', percent: 72 },
      { label: '당도', level: 'MED', percent: 55 },
      { label: '바디감', level: 'SOFT', percent: 52 },
    ],
  },
];

export interface SpaceCard {
  index: string;
  tag: string;
  title: string;
  detail: string;
  image: string;
}

export interface SpaceConcept {
  id: string;
  label: string;
  summary: string;
  cards: SpaceCard[];
}

export const SPACE_CONCEPTS: SpaceConcept[] = [
  {
    id: 'large',
    label: '대형 평수 타입',
    summary: '25평~40평 이상 기준 · 개방형 폴딩 파사드와 여유로운 라운지 좌석 구성',
    cards: [
      {
        index: '01 OPEN FACADE · Natural Wood',
        tag: '자연 채광과 개방감',
        title: '개방형 외관',
        detail: '전면 우드 프레임과 폴딩 도어로 골목의 공기와 빛을 매장 안으로 끌어들입니다.',
        image: '/images/gamsung/space_1.jpg',
      },
      {
        index: '02 WARM LOUNGE · Poetic Breeze',
        tag: '머무름의 여백',
        title: '여백의 라운지',
        detail: '자연석과 미장 벽면, 따뜻한 간접 조명으로 대화가 편안해지는 좌석 간격을 설계합니다.',
        image: '/images/gamsung/space_2.jpg',
      },
      {
        index: '03 OPERATION BAR · Honest Stone',
        tag: '효율적 동선',
        title: '정갈한 추출 바',
        detail: '바리스타의 움직임을 최소화한 워크플로우로 피크타임에도 안정적인 품질을 유지합니다.',
        image: '/images/gamsung/space_3.jpg',
      },
    ],
  },
  {
    id: 'standard',
    label: '기본 평수',
    summary: '10평~20평 표준형 · 1~2인 운영에 최적화된 테이크아웃·홀 겸용 설계',
    cards: [
      {
        index: '01 OPERATION BAR · Compact Flow',
        tag: '1인 운영 최적화',
        title: '효율 중심 추출 바',
        detail: '주문·제조·픽업 동선을 3보 이내로 설계해 인건비 부담을 낮추고 회전율을 높입니다.',
        image: '/images/gamsung/space_3.jpg',
      },
      {
        index: '02 OPEN FACADE · Street Sign',
        tag: '가시성 극대화',
        title: '따뜻한 우드 파사드',
        detail: '도보 유동 고객의 시선을 자연스럽게 이끄는 간결한 간판과 픽업 윈도우 구성입니다.',
        image: '/images/gamsung/space_1.jpg',
      },
      {
        index: '03 WARM LOUNGE · Cozy Corner',
        tag: '알찬 홀 좌석',
        title: '단정한 홀 라운지',
        detail: '컴팩트한 평수에서도 답답함 없이 머물 수 있는 붙박이 벤치와 여백의 조명을 배치합니다.',
        image: '/images/gamsung/space_2.jpg',
      },
    ],
  },
  {
    id: 'poetic',
    label: '바람과 시 Type',
    summary: '시그니처 에디션 · 벽면의 한 줄 시와 도자기·우드 오브제가 어우러진 브랜드 특화 공간',
    cards: [
      {
        index: '01 POETIC WALL · Signature Mood',
        tag: '브랜드 시그니처',
        title: '여백과 문장의 라운지',
        detail: '감성커피 고유의 문장과 조형 기둥이 공간의 정체성을 완성하는 대표 인테리어 타입입니다.',
        image: '/images/gamsung/space_2.jpg',
      },
      {
        index: '02 GALLERY BAR · Craftsmanship',
        tag: '브루잉 쇼케이스',
        title: '시그니처 브루잉 바',
        detail: '스페셜티 원두 추출과 디저트 진열이 하나의 갤러리처럼 보이는 오픈 바 구조입니다.',
        image: '/images/gamsung/space_3.jpg',
      },
      {
        index: '03 STREET TERRACE · Natural Wood',
        tag: '계절의 경계',
        title: '개방형 테라스 파사드',
        detail: '계절의 바람과 햇살을 온전히 느낄 수 있는 감성커피만의 따뜻한 진입부 디자인입니다.',
        image: '/images/gamsung/space_1.jpg',
      },
    ],
  },
];

export const ACADEMY_CURRICULUM = [
  '원두&추출',
  '음료 제조',
  '고객 응대',
  '위생 관리',
  '재고&발주',
  '매장 손익',
];

export interface GoodsItem {
  code: string;
  title: string;
  mobileTitle: string;
  description: string;
  image: string;
}

export const MERCHANDISE_ITEMS: GoodsItem[] = [
  {
    code: '01 · DRINKWARE',
    title: '텀블러 & 드링크웨어 세트',
    mobileTitle: '드링크웨어 세트',
    description: '일상의 온도를 지키는 매트 피니시 텀블러',
    image: '/images/gamsung/goods_1.jpg',
  },
  {
    code: '02 · STATIONERY',
    title: '노트 & 엽서 문구 세트',
    mobileTitle: '노트·엽서 문구',
    description: '한 줄의 시를 기록하는 패브릭 커버 문구',
    image: '/images/gamsung/goods_2.jpg',
  },
  {
    code: '03 · TABLEWARE',
    title: '머그 & 글라스 테이블웨어',
    mobileTitle: '머그·테이블웨어',
    description: '단아한 실루엣의 시그니처 홈카페 잔',
    image: '/images/gamsung/goods_3.jpg',
  },
  {
    code: '04 · CERAMIC',
    title: '감성 도자기 오브제 세트',
    mobileTitle: '감성 도자기 오브제',
    description: '흙과 유약의 결이 살아있는 세라믹 에디션',
    image: '/images/gamsung/goods_4.jpg',
  },
  {
    code: '05 · CLASSIC',
    title: '클래식 매장 굿즈 컬렉션',
    mobileTitle: '클래식 굿즈',
    description: '변치 않는 감성커피 오리지널 굿즈 라인',
    image: '/images/gamsung/goods_5.jpg',
  },
  {
    code: '06 · GIFT',
    title: '원두 & 드립백 기프트 컬렉션',
    mobileTitle: '원두 기프트 세트',
    description: '소중한 분께 전하는 스페셜티 드립백 세트',
    image: '/images/gamsung/goods_6.jpg',
  },
];

export interface BenefitCard {
  kicker: string;
  title: string;
  description: string;
  image: string;
}

export const FRANCHISE_BENEFITS: BenefitCard[] = [
  {
    kicker: 'AWARDS & FINANCE',
    title: '브랜드대상 6관왕 · IBK 금융지원',
    description: '우수 프랜차이즈 수상과 안정적인 창업 자금 대출 연계 지원',
    image: '/images/gamsung/benefit_1.jpg',
  },
  {
    kicker: 'STARTUP SUPPORT',
    title: '창업 지원 혜택',
    description: '초기 투자 부담을 낮추는 가맹비·교육비 특별 면제 프로모션',
    image: '/images/gamsung/benefit_2.jpg',
  },
  {
    kicker: 'PROFIT & EVENT',
    title: '수익성 · 이벤트 안내',
    description: '1인 운영에 최적화된 동선과 높은 재방문율 기반 수익 모델',
    image: '/images/gamsung/benefit_3.jpg',
  },
];

export interface ProcessStep {
  step: string;
  timing: string;
  title: string;
  description: string;
}

export const OPENING_STEPS: ProcessStep[] = [
  { step: '01', timing: 'DAY 1', title: '창업 문의', description: '희망 지역·예산 확인' },
  { step: '02', timing: '1주차', title: '개별 상담', description: '브랜드·개설 조건 안내' },
  { step: '03', timing: '1-2주차', title: '상권 분석', description: '후보지 조사·점포 검토' },
  { step: '04', timing: '2-4주차', title: '가맹 계약', description: '정보공개서 숙고 후 계약' },
  { step: '05', timing: '4-6주차', title: '설계 · 시공', description: '감성 공간 맞춤 시공' },
  { step: '06', timing: '6주차~', title: '교육 · 오픈', description: '아카데미 실습 및 오픈' },
];

export interface FaqItem {
  number: string;
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    number: '01',
    question: '카페 경험이 없어도 창업할 수 있나요?',
    answer:
      '네, 가능합니다. 감성 바리스타 아카데미에서 원두 추출, 시그니처 레시피, 포스 및 재고 관리, 고객 응대까지 1:1 실전 시뮬레이션 교육을 진행하며 오픈 초기에는 본사 슈퍼바이저가 현장에 파견되어 안정적인 운영을 돕습니다.',
  },
  {
    number: '02',
    question: '알아본 점포가 없어도 상담이 가능한가요?',
    answer:
      '물론입니다. 희망하시는 지역과 예산 범위만 알려주시면 감성 상권분석팀(Gamsung Area Lab)이 배후 수요, 시간대별 유동인구, 임대 조건을 직접 현장 실사해 최적의 후보 점포를 추천해 드립니다.',
  },
  {
    number: '03',
    question: '최소 면적과 준비 기간은?',
    answer:
      '표준 개설 기준은 전용면적 10평 이상이며, 점포 계약 완료 시점부터 인테리어 설계·시공 및 아카데미 교육까지 평균 6주 내외로 오픈 준비가 완료됩니다.',
  },
];

export const AREA_LAB_POINTS = [
  {
    index: '01',
    title: '배후 수요 분석',
    description: '주거 세대·오피스 밀집도 및 소비 성향 정밀 파악',
  },
  {
    index: '02',
    title: '시간대별 유동·가시성 조사',
    description: '출근·점심·주말 동선과 간판 노출 가시성 현장 실사',
  },
  {
    index: '03',
    title: '경쟁 매장·손익 검토',
    description: '반경 내 경쟁 현황 비교 및 현실적인 손익 시뮬레이션',
  },
];

export const SEPARATE_COST_DETAILS = [
  '냉난방기, 철거 및 외부 파사드 보강 공사는 점포 현장 상태에 따라 별도 산정됩니다.',
  '전기 증설(기본 15kW 이상 권장), 급배수 인입, 도시가스, 소방·덕트 공사는 점포 조건에 따라 상이합니다.',
  'CCTV, 음향 장비, 포스·키오스크 월 이용료 및 초도 원부자재·부가가치세(VAT)는 별도입니다.',
];
