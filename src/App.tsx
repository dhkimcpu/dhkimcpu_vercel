import { useState, type FormEvent } from 'react';
import { ArrowRight, ChevronDown } from 'lucide-react';
import {
  ACADEMY_CURRICULUM,
  AREA_LAB_POINTS,
  FAQ_ITEMS,
  FRANCHISE_BENEFITS,
  MERCHANDISE_ITEMS,
  OPENING_STEPS,
  SPACE_CONCEPTS,
  SPECIALTY_BEANS,
} from './data/gamsungData';
import { Header } from './components/Header';
import { ResilientImage } from './components/ResilientImage';
import { SignatureLatteSection } from './components/SignatureLatteSection';
import { CostCalculatorSection } from './components/CostCalculatorSection';
import {
  ConsultationModal,
  type ConsultationPrefill,
} from './components/ConsultationModal';

const BRAND_KEYWORDS = ['진심', '정갈함', '여백', '따뜻함', '단아함'];

export default function App() {
  const [modalOpen, setModalOpen] = useState(false);
  const [modalPrefill, setModalPrefill] = useState<ConsultationPrefill | null>(null);

  const [selectedBeanIndex, setSelectedBeanIndex] = useState(0);
  const [activeSpaceId, setActiveSpaceId] = useState(SPACE_CONCEPTS[0].id);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  // Quick consultation inputs in the dark 1:1 section
  const [formName, setFormName] = useState('');
  const [formPhone, setFormPhone] = useState('');
  const [formRegion, setFormRegion] = useState('');
  const [formArea, setFormArea] = useState('');

  const openConsultation = (sourceLabel?: string, prefill?: ConsultationPrefill) => {
    setModalPrefill(prefill ? { ...prefill, sourceLabel } : { sourceLabel });
    setModalOpen(true);
  };

  const handleQuickConsultSubmit = (e: FormEvent) => {
    e.preventDefault();
    openConsultation('1:1 무료 창업 상담 신청하기', {
      name: formName.trim(),
      phone: formPhone.trim(),
      region: formRegion.trim(),
      area: formArea.trim(),
    });
  };

  const activeSpace =
    SPACE_CONCEPTS.find((concept) => concept.id === activeSpaceId) || SPACE_CONCEPTS[0];

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-[#1C1917] pb-16 md:pb-0">
      <Header onOpenConsultation={(label) => openConsultation(label)} />

      <main>
        {/* 1. HERO SECTION */}
        <section id="hero" className="bg-[#FAF9F6] pt-10 pb-14 lg:pt-20 lg:pb-24">
          <div className="max-w-[1152px] mx-auto px-5 sm:px-6">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              {/* Left Copy Block */}
              <div className="lg:col-span-5">
                <p className="text-[11px] font-semibold tracking-[0.16em] text-[#D62828] mb-4">
                  GAMSUNG COFFEE · FRANCHISE VOL.2026
                </p>
                <h1 className="font-editorial text-[34px] sm:text-5xl lg:text-[52px] font-semibold text-[#1C1917] leading-[1.22] tracking-tight mb-4">
                  감성카페의 시작,
                  <br />
                  감성커피
                </h1>
                <p className="text-sm sm:text-base text-[#6B655E] leading-relaxed mb-7 lg:mb-9">
                  정성으로 내린 한 잔이 당신의 마음에 닿기를
                </p>

                {/* Desktop CTAs */}
                <div className="hidden lg:flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => openConsultation('히어로 창업 문의하기')}
                    className="px-7 py-3.5 text-sm font-semibold text-white bg-[#D62828] hover:bg-[#B81F1F] rounded-full transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D62828]"
                  >
                    나의 창업 문의하기
                  </button>
                  <a
                    href="#signature"
                    className="px-7 py-3.5 text-sm font-medium text-[#1C1917] bg-white hover:bg-[#F2F0EC] border border-[#DED9CE] rounded-full transition-colors whitespace-nowrap shrink-0"
                  >
                    시그니처 메뉴 보기
                  </a>
                </div>
              </div>

              {/* Right Editorial Hero Image */}
              <div className="lg:col-span-7 relative">
                <div className="aspect-[4/3] lg:aspect-[16/10] rounded-2xl overflow-hidden bg-[#EDE9E1] border border-[#E6E2DA]/80">
                  <ResilientImage
                    src="/images/gamsung/hero_clean.jpg"
                    alt="따뜻한 햇살이 드는 감성커피 창가 테이블과 커피 한 잔"
                    loading="eager"
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Desktop Editorial Quote Overlap Card */}
                <div className="hidden lg:block absolute -bottom-5 left-6 bg-white/95 backdrop-blur-sm border border-[#E6E2DA] rounded-xl px-5 py-3.5 shadow-sm">
                  <p className="text-[10px] font-semibold tracking-[0.14em] text-[#8C857D] mb-0.5">
                    A BEAUTIFUL CONNECTION
                  </p>
                  <p className="text-xs font-semibold text-[#1C1917]">
                    우리가 이렇게 만난 건 인연이에요
                  </p>
                </div>
              </div>

              {/* Mobile Full-Width Stacked CTAs */}
              <div className="flex lg:hidden flex-col gap-2.5 pt-1">
                <button
                  type="button"
                  onClick={() => openConsultation('모바일 히어로 창업 문의하기')}
                  className="w-full py-3.5 text-sm font-semibold text-white bg-[#D62828] hover:bg-[#B81F1F] rounded-xl transition-colors cursor-pointer"
                >
                  나의 창업 문의하기
                </button>
                <a
                  href="#signature"
                  className="w-full py-3.5 text-center text-sm font-medium text-[#1C1917] bg-white hover:bg-[#F2F0EC] border border-[#DED9CE] rounded-xl transition-colors"
                >
                  시그니처 메뉴 보기
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* 2. BRAND STORY SECTION */}
        <section
          id="brand-story"
          className="bg-[#FAF9F6] py-16 lg:py-24 border-t border-[#E6E2DA]/80"
        >
          <div className="max-w-[1152px] mx-auto px-5 sm:px-6">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              {/* Left Asymmetric Editorial Collage (Desktop) */}
              <div className="hidden lg:grid lg:col-span-6 grid-cols-12 gap-4 items-end">
                <div className="col-span-7 aspect-[4/5] rounded-2xl overflow-hidden bg-[#EDE9E1]">
                  <ResilientImage
                    src="/images/gamsung/story_1.jpg"
                    alt="정성껏 핸드드립 커피를 추출하는 감성커피 바리스타"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="col-span-5 flex flex-col gap-4">
                  <div className="aspect-square rounded-2xl overflow-hidden bg-[#EDE9E1]">
                    <ResilientImage
                      src="/images/gamsung/story_2.jpg"
                      alt="따뜻한 라떼 아트가 담긴 감성커피 한 잔"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="bg-[#F2F0EC] rounded-xl p-4 border border-[#E6E2DA]">
                    <p className="text-[10px] font-semibold tracking-[0.14em] text-[#8C857D] mb-1">
                      CHAPTER 01 · PHILOSOPHY
                    </p>
                    <p className="font-editorial text-sm font-semibold text-[#1C1917]">
                      감(感)과 성(誠)의 기준
                    </p>
                  </div>
                </div>
              </div>

              {/* Right Narrative Column */}
              <div className="lg:col-span-6">
                <p className="text-[11px] font-semibold tracking-[0.16em] text-[#B91C1C] mb-2.5">
                  BRAND STORY · 感 誠
                </p>
                <h2 className="font-editorial text-2xl sm:text-3xl lg:text-[34px] font-semibold text-[#1C1917] leading-[1.35] mb-4">
                  감은 느끼는 마음,
                  <br />
                  성은 한결같은 정성입니다.
                </h2>
                <p className="text-sm text-[#6B655E] leading-relaxed mb-7">
                  선택받는 카페에는 이유가 있습니다. 두 글자가 만나 감성커피의 기준이 됩니다.
                </p>

                {/* Mobile Visual Story Cards (Matches 390px Mockup) */}
                <div className="grid grid-cols-1 gap-5 lg:hidden mb-6">
                  <article className="bg-white rounded-2xl border border-[#E6E2DA] overflow-hidden">
                    <div className="aspect-[4/3] bg-[#EDE9E1]">
                      <ResilientImage
                        src="/images/gamsung/story_1.jpg"
                        alt="감 · 느끼다 바리스타 추출"
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="p-5">
                      <p className="text-[11px] font-semibold tracking-[0.12em] text-[#D62828] mb-1">
                        01 GAM 感
                      </p>
                      <h3 className="text-base font-semibold text-[#1C1917] mb-1.5">감 · 느끼다</h3>
                      <p className="text-xs text-[#6B655E] leading-relaxed">
                        공간의 온도와 향, 음악까지 고객이 머무는 모든 순간을 섬세하게 봅니다.
                      </p>
                    </div>
                  </article>

                  <article className="bg-white rounded-2xl border border-[#E6E2DA] overflow-hidden">
                    <div className="aspect-[4/3] bg-[#EDE9E1]">
                      <ResilientImage
                        src="/images/gamsung/story_2.jpg"
                        alt="성 · 정성 따뜻한 커피"
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="p-5">
                      <p className="text-[11px] font-semibold tracking-[0.12em] text-[#D62828] mb-1">
                        02 SUNG 誠
                      </p>
                      <h3 className="text-base font-semibold text-[#1C1917] mb-1.5">성 · 정성</h3>
                      <p className="text-xs text-[#6B655E] leading-relaxed">
                        좋은 원두와 바른 레시피, 한결같은 서비스로 매일의 신뢰를 만듭니다.
                      </p>
                    </div>
                  </article>
                </div>

                {/* Desktop 2-Column Philosophy Cards */}
                <div className="hidden lg:grid grid-cols-2 gap-4 mb-7">
                  <div className="bg-[#F2F0EC] rounded-xl p-5 border border-[#E6E2DA]">
                    <p className="text-[11px] font-semibold tracking-[0.12em] text-[#D62828] mb-2">
                      01 GAM 感 · 느끼다
                    </p>
                    <h3 className="text-sm font-semibold text-[#1C1917] mb-2">
                      공간의 온도와 향, 음악까지
                    </h3>
                    <p className="text-xs text-[#6B655E] leading-relaxed">
                      고객이 머무는 모든 순간과 감각을 섬세하게 바라봅니다.
                    </p>
                  </div>

                  <div className="bg-[#F2F0EC] rounded-xl p-5 border border-[#E6E2DA]">
                    <p className="text-[11px] font-semibold tracking-[0.12em] text-[#D62828] mb-2">
                      02 SUNG 誠 · 정성
                    </p>
                    <h3 className="text-sm font-semibold text-[#1C1917] mb-2">
                      좋은 원두와 바른 레시피
                    </h3>
                    <p className="text-xs text-[#6B655E] leading-relaxed">
                      한결같은 서비스와 기본기로 매일의 신뢰를 만듭니다.
                    </p>
                  </div>
                </div>

                {/* Clean Unboxed Keyword Metadata */}
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs font-medium text-[#57534E] pt-4 border-t border-[#E6E2DA]">
                  {BRAND_KEYWORDS.map((word, index) => (
                    <span key={word} className="inline-flex items-center gap-3">
                      {index > 0 && <span aria-hidden="true" className="text-[#C7C0B5]">·</span>}
                      <span>{word}</span>
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 3. SPECIALTY COFFEE SELECTION */}
        <section id="beans" className="bg-[#F2F0EC] py-16 lg:py-24">
          <div className="max-w-[1152px] mx-auto px-5 sm:px-6">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-8 lg:mb-11">
              <div>
                <p className="text-[11px] font-semibold tracking-[0.16em] text-[#B91C1C] mb-2">
                  SIGNATURE COFFEE SELECTION · 04
                </p>
                <h2 className="font-editorial text-2xl sm:text-3xl lg:text-[34px] font-semibold text-[#1C1917]">
                  <span className="lg:hidden">스페셜티 원두 4종</span>
                  <span className="hidden lg:inline">매일 아침 로스팅한 스페셜티 원두 4종</span>
                </h2>
              </div>
              <p className="text-sm text-[#6B655E] max-w-sm leading-relaxed">
                산지 고유의 개성과 균형감을 살려 오늘의 기분에 맞는 한 잔을 제안합니다.
              </p>
            </div>

            <div className="flex lg:grid lg:grid-cols-4 gap-4 overflow-x-auto lg:overflow-visible snap-x snap-mandatory no-scrollbar pb-2 lg:pb-0">
              {SPECIALTY_BEANS.map((bean, idx) => {
                const isSelected = selectedBeanIndex === idx;
                return (
                  <button
                    key={bean.number}
                    type="button"
                    onClick={() => setSelectedBeanIndex(idx)}
                    className={`min-w-[260px] lg:min-w-0 snap-start text-left bg-white rounded-2xl p-6 border transition-colors cursor-pointer flex flex-col justify-between ${
                      isSelected
                        ? 'border-[#D62828]'
                        : 'border-[#E6E2DA] hover:border-[#CFC8BC]'
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 text-[11px] font-semibold tracking-[0.1em] mb-4">
                        <span className="text-[#8C857D] tabular-nums">{bean.number}</span>
                        <span className={bean.isSignature ? 'text-[#D62828]' : 'text-[#78716C]'}>
                          {bean.roastProfile}
                        </span>
                      </div>

                      <h3 className="text-base font-bold text-[#1C1917] tracking-tight mb-1">
                        {bean.name}
                      </h3>
                      <p className="text-xs font-semibold text-[#57534E] mb-3">{bean.subtitle}</p>
                      <p className="text-xs text-[#6B655E] leading-relaxed mb-5">
                        {bean.description}
                      </p>
                    </div>

                    <div className="pt-3.5 border-t border-[#F2EFE9] text-[11px] font-medium text-[#78716C]">
                      {bean.notes.join(' · ')}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {/* 4. SIGNATURE LATTE BAR */}
        <SignatureLatteSection />

        {/* 5. SPACE & INTERIOR */}
        <section id="space" className="bg-[#FAF9F6] py-16 lg:py-24">
          <div className="max-w-[1152px] mx-auto px-5 sm:px-6">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 mb-8 lg:mb-10">
              <div>
                <p className="text-[11px] font-semibold tracking-[0.16em] text-[#B91C1C] mb-2">
                  SPACE &amp; INTERIOR
                </p>
                <h2 className="font-editorial text-2xl sm:text-3xl lg:text-[34px] font-semibold text-[#1C1917] mb-2">
                  나무와 돌과 바람과 시
                </h2>
                <p className="text-xs sm:text-sm text-[#6B655E]">
                  Natural Wood · Honest Stone · Poetic Breeze — 오래 머물고 싶은 장면을 만듭니다.
                </p>
              </div>

              {/* Interactive Space Type Switcher */}
              <div
                role="tablist"
                aria-label="공간 인테리어 타입"
                className="inline-flex items-center gap-1 p-1 bg-[#F2F0EC] border border-[#E6E2DA] rounded-xl self-start lg:self-auto"
              >
                {SPACE_CONCEPTS.map((concept) => {
                  const isActive = concept.id === activeSpaceId;
                  return (
                    <button
                      key={concept.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveSpaceId(concept.id)}
                      className={`px-3.5 py-2 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        isActive
                          ? 'bg-[#D62828] lg:bg-[#1C1917] text-white'
                          : 'text-[#57534E] hover:text-[#1C1917]'
                      }`}
                    >
                      {concept.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <p className="text-xs font-medium text-[#78716C] mb-6">{activeSpace.summary}</p>

            <div className="flex lg:grid lg:grid-cols-3 gap-5 overflow-x-auto lg:overflow-visible snap-x snap-mandatory no-scrollbar pb-2 lg:pb-0">
              {activeSpace.cards.map((card) => (
                <article
                  key={`${activeSpace.id}-${card.title}`}
                  className="min-w-[280px] lg:min-w-0 snap-start group"
                >
                  <div className="aspect-[4/3] rounded-2xl overflow-hidden bg-[#EDE9E1] border border-[#E6E2DA] mb-3.5">
                    <ResilientImage
                      src={card.image}
                      alt={card.title}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  </div>
                  <p className="text-[11px] font-semibold tracking-[0.08em] text-[#8C857D] mb-1">
                    {card.index}
                  </p>
                  <h3 className="text-base font-semibold text-[#1C1917] mb-1">{card.title}</h3>
                  <p className="text-xs text-[#6B655E] leading-relaxed">{card.detail}</p>
                </article>
              ))}
            </div>

            <div className="mt-8 flex justify-end">
              <button
                type="button"
                onClick={() => openConsultation('내 매장 공간 상담받기')}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold text-[#1C1917] bg-white hover:bg-[#F2F0EC] border border-[#DED9CE] rounded-full transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>내 매장 공간 상담받기</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </section>

        {/* 6. GAMSUNG ACADEMY */}
        <section id="academy" className="bg-[#FAF9F6] pb-16 lg:pb-24">
          <div className="max-w-[1152px] mx-auto px-5 sm:px-6">
            <div className="grid grid-cols-1 lg:grid-cols-12 bg-white rounded-2xl border border-[#E6E2DA] overflow-hidden items-stretch">
              <div className="lg:col-span-5 aspect-[4/3] lg:aspect-auto bg-[#EDE9E1]">
                <ResilientImage
                  src="/images/gamsung/academy.jpg"
                  alt="감성 바리스타 아카데미 에스프레소 추출 교육"
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="lg:col-span-7 p-6 sm:p-8 lg:p-11 flex flex-col justify-center">
                <p className="text-[11px] font-semibold tracking-[0.16em] text-[#B91C1C] mb-2">
                  GAMSUNG ACADEMY
                </p>
                <h2 className="font-editorial text-xl sm:text-2xl lg:text-[28px] font-semibold text-[#1C1917] leading-snug mb-3">
                  <span className="lg:hidden">감성 바리스타 아카데미</span>
                  <span className="hidden lg:inline">
                    고객에게 전하는 따뜻한 레시피를 배우는 시간
                  </span>
                </h2>
                <p className="text-sm text-[#6B655E] leading-relaxed mb-7">
                  경험 유무보다 중요한 것은 정확한 기준입니다. 이론과 반복 실습, 실제 상황을 반영한
                  시뮬레이션으로 매장 운영을 돕습니다.
                </p>

                <div className="grid grid-cols-3 sm:grid-cols-6 lg:grid-cols-3 gap-2.5">
                  {ACADEMY_CURRICULUM.map((topic, index) => (
                    <div
                      key={topic}
                      className="px-3.5 py-2.5 rounded-lg bg-[#FAF9F6] border border-[#EFECE5] text-center lg:text-left"
                    >
                      <span className="hidden lg:inline text-[10px] font-semibold text-[#A8A29E] tabular-nums mr-1.5">
                        0{index + 1}
                      </span>
                      <span className="text-xs font-medium text-[#44403C] whitespace-nowrap">
                        {topic}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 7. MERCHANDISE */}
        <section id="goods" className="bg-[#FAF9F6] py-16 lg:py-24 border-t border-[#E6E2DA]/80">
          <div className="max-w-[1152px] mx-auto px-5 sm:px-6">
            <div className="flex items-end justify-between gap-4 mb-8 lg:mb-10">
              <div>
                <p className="text-[11px] font-semibold tracking-[0.16em] text-[#B91C1C] mb-2">
                  MERCHANDISE
                </p>
                <h2 className="font-editorial text-2xl sm:text-3xl lg:text-[34px] font-semibold text-[#1C1917]">
                  <span className="lg:hidden">감성커피 시그니처 굿즈</span>
                  <span className="hidden lg:inline">너에게 주고 싶은 내 마음의 감성</span>
                </h2>
              </div>
              <span className="text-[11px] font-semibold tracking-[0.12em] text-[#8C857D] whitespace-nowrap">
                6 CURATED OBJECTS
              </span>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
              {MERCHANDISE_ITEMS.map((item) => (
                <article key={item.code} className="group">
                  <div className="aspect-[4/3] rounded-xl sm:rounded-2xl overflow-hidden bg-[#EDE9E1] border border-[#E6E2DA] mb-3">
                    <ResilientImage
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  </div>
                  <p className="hidden sm:block text-[10px] font-semibold tracking-[0.12em] text-[#8C857D] mb-1">
                    {item.code}
                  </p>
                  <h3 className="text-sm sm:text-base font-semibold text-[#1C1917] mb-0.5">
                    <span className="sm:hidden">{item.mobileTitle}</span>
                    <span className="hidden sm:inline">{item.title}</span>
                  </h3>
                  <p className="hidden sm:block text-xs text-[#6B655E]">{item.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 8. FRANCHISE TRUST & BENEFITS */}
        <section id="benefits" className="bg-[#F2F0EB] pt-16 pb-14 lg:pt-24 lg:pb-16">
          <div className="max-w-[1152px] mx-auto px-5 sm:px-6">
            <div className="mb-8 lg:mb-10">
              <p className="text-[11px] font-semibold tracking-[0.16em] text-[#B91C1C] mb-2">
                FRANCHISE TRUST &amp; BENEFITS
              </p>
              <h2 className="font-editorial text-2xl sm:text-3xl lg:text-[34px] font-semibold text-[#1C1917]">
                <span className="lg:hidden">검증된 브랜드 신뢰와 혜택</span>
                <span className="hidden lg:inline">검증된 브랜드 신뢰와 창업 지원 혜택</span>
              </h2>
            </div>

            <div className="flex lg:grid lg:grid-cols-3 gap-5 overflow-x-auto lg:overflow-visible snap-x snap-mandatory no-scrollbar pb-2 lg:pb-0">
              {FRANCHISE_BENEFITS.map((benefit) => (
                <article
                  key={benefit.kicker}
                  className="min-w-[290px] lg:min-w-0 snap-start bg-white rounded-2xl border border-[#E6E2DA] overflow-hidden flex flex-col"
                >
                  <div className="aspect-[16/10] bg-[#EDE9E1] border-b border-[#EFECE5]">
                    <ResilientImage
                      src={benefit.image}
                      alt={benefit.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-5 sm:p-6 flex-1">
                    <p className="text-[10px] font-semibold tracking-[0.14em] text-[#D62828] mb-1.5">
                      {benefit.kicker}
                    </p>
                    <h3 className="text-base font-semibold text-[#1C1917] mb-2">
                      {benefit.title}
                    </h3>
                    <p className="text-xs text-[#6B655E] leading-relaxed">{benefit.description}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 9. OPENING PROCESS (6 STEPS) */}
        <section id="process" className="bg-[#F2F0EB] pb-14 lg:pb-16">
          <div className="max-w-[1152px] mx-auto px-5 sm:px-6">
            <div className="mb-8">
              <p className="text-[11px] font-semibold tracking-[0.16em] text-[#B91C1C] mb-2">
                OPENING PROCESS
              </p>
              <h2 className="font-editorial text-2xl sm:text-3xl lg:text-[32px] font-semibold text-[#1C1917]">
                <span className="lg:hidden">개설 절차 6단계</span>
                <span className="hidden lg:inline">문의부터 오픈까지, 한 걸음씩 정확하게</span>
              </h2>
            </div>

            <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-3.5">
              {OPENING_STEPS.map((step) => (
                <li
                  key={step.step}
                  className="bg-white rounded-xl border border-[#E6E2DA] p-4 sm:p-5 flex lg:flex-col items-center lg:items-start justify-between lg:justify-start gap-4"
                >
                  <div className="flex lg:flex-col items-center lg:items-start gap-3.5 lg:gap-2.5 lg:w-full">
                    <div className="flex items-center justify-between lg:w-full">
                      <span className="inline-flex items-center justify-center w-7 h-7 lg:w-auto lg:h-auto rounded-full lg:rounded-none bg-[#D62828] lg:bg-transparent text-white lg:text-[#D62828] text-xs font-bold tabular-nums">
                        {step.step}
                      </span>
                      <span className="hidden lg:inline text-[11px] font-medium text-[#8C857D] tabular-nums">
                        {step.timing}
                      </span>
                    </div>
                    <div>
                      <h3 className="text-sm font-semibold text-[#1C1917] mb-0.5">{step.title}</h3>
                      <p className="text-xs text-[#6B655E]">{step.description}</p>
                    </div>
                  </div>
                  <span className="lg:hidden text-[11px] font-medium text-[#8C857D] tabular-nums shrink-0">
                    {step.timing}
                  </span>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* 10. INTERACTIVE COST CALCULATOR */}
        <CostCalculatorSection />

        {/* 11. GAMSUNG AREA LAB */}
        <section id="area-lab" className="bg-[#FAF9F6] py-16 lg:py-24">
          <div className="max-w-[1152px] mx-auto px-5 sm:px-6">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
              <div className="lg:col-span-6 aspect-[4/3] lg:aspect-auto rounded-2xl overflow-hidden bg-[#EDE9E1] border border-[#E6E2DA]">
                <ResilientImage
                  src="/images/gamsung/area_lab.jpg"
                  alt="감성커피 실제 가맹점 입지 및 외관 전경"
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="lg:col-span-6 flex flex-col justify-center">
                <p className="text-[11px] font-semibold tracking-[0.16em] text-[#B91C1C] mb-2">
                  GAMSUNG AREA LAB
                </p>
                <h2 className="font-editorial text-2xl sm:text-3xl lg:text-[34px] font-semibold text-[#1C1917] leading-snug mb-6">
                  데이터와 현장으로 검증하는 입지 분석
                </h2>

                <ol className="space-y-5 mb-8">
                  {AREA_LAB_POINTS.map((point) => (
                    <li key={point.index} className="flex items-start gap-3.5">
                      <span className="text-xs font-bold text-[#D62828] tabular-nums pt-0.5 shrink-0">
                        {point.index}
                      </span>
                      <div>
                        <h3 className="text-sm font-semibold text-[#1C1917] mb-1">
                          {point.title}
                        </h3>
                        <p className="text-xs sm:text-sm text-[#6B655E] leading-relaxed">
                          {point.description}
                        </p>
                      </div>
                    </li>
                  ))}
                </ol>

                <div>
                  <button
                    type="button"
                    onClick={() => openConsultation('무료 상권 검토 신청')}
                    className="w-full sm:w-auto px-7 py-3 text-sm font-semibold text-[#D62828] bg-white hover:bg-[#D62828] hover:text-white border border-[#D62828] rounded-full transition-colors cursor-pointer whitespace-nowrap"
                  >
                    무료 상권 검토 신청
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 12. FAQ SECTION */}
        <section id="faq" className="bg-[#FAF9F6] pb-16 lg:pb-24">
          <div className="max-w-3xl mx-auto px-5 sm:px-6">
            <div className="text-center mb-8 lg:mb-10">
              <p className="text-[11px] font-semibold tracking-[0.16em] text-[#8C857D] mb-2">
                FAQ
              </p>
              <h2 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#1C1917]">
                자주 묻는 질문
              </h2>
            </div>

            <div className="space-y-3">
              {FAQ_ITEMS.map((item, idx) => {
                const isOpen = openFaqIndex === idx;
                return (
                  <div
                    key={item.number}
                    className="bg-white rounded-xl border border-[#E6E2DA] overflow-hidden"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                      className="w-full flex items-center justify-between gap-4 px-5 sm:px-6 py-4 sm:py-5 text-left cursor-pointer hover:bg-[#FAF9F6]/70 transition-colors"
                    >
                      <span className="text-sm sm:text-[15px] font-semibold text-[#1C1917]">
                        <span className="text-[#8C857D] tabular-nums mr-2.5">{item.number}</span>
                        {item.question}
                      </span>
                      <ChevronDown
                        className={`w-4 h-4 text-[#78716C] shrink-0 transition-transform duration-200 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <div className="px-5 sm:px-6 pb-5 pt-1 text-sm text-[#57534E] leading-relaxed border-t border-[#F2EFE9]">
                        {item.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* 13. 1:1 CONSULTATION DARK SECTION */}
        <section id="consultation" className="bg-[#292724] text-[#FAF9F6] py-16 lg:py-24">
          <div className="max-w-[1152px] mx-auto px-5 sm:px-6">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              {/* Left Narrative + Storefront Photo */}
              <div className="lg:col-span-5">
                <p className="text-[11px] font-semibold tracking-[0.16em] text-[#F87171] mb-2.5">
                  1:1 CONSULTATION
                </p>
                <h2 className="font-editorial text-2xl sm:text-3xl lg:text-[34px] font-semibold text-white leading-snug mb-3 tracking-wide">
                  당신만의 감성카페를
                  <br />
                  함께 시작하세요
                </h2>
                <p className="text-sm text-[#D6D3CD] leading-relaxed mb-7">
                  희망 지역과 예상 평수를 남겨주시면 담당 창업 컨설턴트가 1:1 맞춤 상담을
                  도와드립니다.
                </p>

                <div className="aspect-[16/10] rounded-2xl overflow-hidden border border-white/10">
                  <ResilientImage
                    src="/images/gamsung/consult_store.jpg"
                    alt="감성커피 매장 정면 전경"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>

              {/* Right Quick Consultation Card -> Launches Google Form Modal */}
              <div className="lg:col-span-7">
                <form
                  onSubmit={handleQuickConsultSubmit}
                  className="bg-white text-[#1C1917] rounded-2xl p-6 sm:p-8 lg:p-9"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-5">
                    <div>
                      <label
                        htmlFor="consult-name"
                        className="block text-xs font-semibold text-[#44403C] mb-1.5"
                      >
                        성함
                      </label>
                      <input
                        id="consult-name"
                        type="text"
                        value={formName}
                        onChange={(e) => setFormName(e.target.value)}
                        placeholder="예: 홍길동"
                        className="w-full px-4 py-3 text-sm bg-[#FAF9F6] border border-[#E6E2DA] rounded-xl text-[#1C1917] placeholder:text-[#A8A29E] focus:outline-none focus:border-[#D62828]"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="consult-phone"
                        className="block text-xs font-semibold text-[#44403C] mb-1.5"
                      >
                        연락처
                      </label>
                      <input
                        id="consult-phone"
                        type="tel"
                        value={formPhone}
                        onChange={(e) => setFormPhone(e.target.value)}
                        placeholder="010-0000-0000"
                        className="w-full px-4 py-3 text-sm bg-[#FAF9F6] border border-[#E6E2DA] rounded-xl text-[#1C1917] placeholder:text-[#A8A29E] focus:outline-none focus:border-[#D62828]"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="consult-region"
                        className="block text-xs font-semibold text-[#44403C] mb-1.5"
                      >
                        희망 지역
                      </label>
                      <input
                        id="consult-region"
                        type="text"
                        value={formRegion}
                        onChange={(e) => setFormRegion(e.target.value)}
                        placeholder="예: 서울 송파구"
                        className="w-full px-4 py-3 text-sm bg-[#FAF9F6] border border-[#E6E2DA] rounded-xl text-[#1C1917] placeholder:text-[#A8A29E] focus:outline-none focus:border-[#D62828]"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="consult-area"
                        className="block text-xs font-semibold text-[#44403C] mb-1.5"
                      >
                        예상 평수
                      </label>
                      <input
                        id="consult-area"
                        type="text"
                        value={formArea}
                        onChange={(e) => setFormArea(e.target.value)}
                        placeholder="예: 15평"
                        className="w-full px-4 py-3 text-sm bg-[#FAF9F6] border border-[#E6E2DA] rounded-xl text-[#1C1917] placeholder:text-[#A8A29E] focus:outline-none focus:border-[#D62828]"
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full py-4 text-sm font-semibold text-white bg-[#D62828] hover:bg-[#B81F1F] rounded-xl transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D62828]"
                  >
                    무료 창업 상담 신청하기
                  </button>
                  <p className="mt-3 text-center text-xs text-[#78716C]">
                    버튼 클릭 시 공식 감성커피 구글 폼 창업상담 입력 화면이 열립니다.
                  </p>
                </form>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* 14. FOOTER */}
      <footer className="bg-[#1A1918] text-[#A8A29E] py-10 border-t border-white/5">
        <div className="max-w-[1152px] mx-auto px-5 sm:px-6 text-xs leading-relaxed space-y-2">
          <p className="text-sm font-semibold text-[#FAF9F6] tracking-wide">
            감성커피 · GAMSUNG COFFEE
          </p>
          <p>
            (주)비브라더스 · 사업자등록번호 215-87-87293 · 본사 서울시 송파구 중대로12길 9
            (가락동 122-4) · 가맹문의 02-401-1966 · E-mail b_brothers@naver.com
          </p>
          <p className="text-[#78716C]">
            * 본 페이지의 예상 창업 비용은 10평 표준 점포 기준이며 점포 여건 및 별도 공사에 따라
            달라질 수 있습니다.
          </p>
          <p className="pt-2 text-[11px] text-[#78716C]">
            © 2026 GAMSUNG COFFEE. ALL RIGHTS RESERVED.
          </p>
        </div>
      </footer>

      {/* MOBILE STICKY BOTTOM CTA BAR (Compact 56px, well within 15% mobile cap) */}
      <div className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-white/95 backdrop-blur-sm border-t border-[#E6E2DA] px-4 py-2">
        <div className="flex items-center gap-2.5 max-w-md mx-auto">
          <button
            type="button"
            onClick={() => openConsultation('모바일 하단 상권상담')}
            className="flex-1 py-2.5 text-xs font-semibold text-[#1C1917] bg-white border border-[#DED9CE] rounded-xl cursor-pointer whitespace-nowrap"
          >
            상권상담
          </button>
          <button
            type="button"
            onClick={() => openConsultation('모바일 하단 창업 문의하기')}
            className="flex-[1.6] py-2.5 text-xs font-semibold text-white bg-[#D62828] hover:bg-[#B81F1F] rounded-xl cursor-pointer whitespace-nowrap"
          >
            창업 문의하기
          </button>
        </div>
      </div>

      {/* GOOGLE FORM CONSULTATION MODAL */}
      <ConsultationModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        prefill={modalPrefill}
      />
    </div>
  );
}
