import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { SIGNATURE_LATTES } from '../data/gamsungData';
import { ResilientImage } from './ResilientImage';

export function SignatureLatteSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = SIGNATURE_LATTES[activeIndex];
  const otherLattes = SIGNATURE_LATTES.map((item, idx) => ({ item, idx })).filter(
    ({ idx }) => idx !== activeIndex
  );

  return (
    <section id="signature" className="bg-[#F2F0EC] py-16 lg:py-24 border-t border-[#E6E2DA]/70">
      <div className="max-w-[1152px] mx-auto px-5 sm:px-6">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-8 lg:mb-12">
          <div>
            <p className="text-[11px] font-semibold tracking-[0.16em] text-[#B91C1C] mb-2">
              LATTE BAR · SIGNATURE 05
            </p>
            <h2 className="font-editorial text-2xl sm:text-3xl lg:text-[34px] font-semibold text-[#1C1917] leading-tight">
              <span className="lg:hidden">시그니처 라떼 바</span>
              <span className="hidden lg:inline">조금 더 특별한 시그니처 라떼</span>
            </h2>
          </div>
          <p className="text-sm text-[#6B655E] max-w-sm leading-relaxed">
            감성 블렌드 에스프레소와 정성으로 고른 원재료가 만나 다섯 가지 계절의 장면을 만듭니다.
          </p>
        </div>

        {/* Mobile Interactive Tab Bar */}
        <div
          role="tablist"
          aria-label="시그니처 라떼 선택"
          className="flex lg:hidden items-center gap-2 overflow-x-auto no-scrollbar pb-4"
        >
          {SIGNATURE_LATTES.map((latte, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={latte.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveIndex(idx)}
                className={`px-4 py-2 text-xs font-medium rounded-full transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  isActive
                    ? 'bg-[#D62828] text-white'
                    : 'bg-white text-[#57534E] border border-[#E6E2DA] hover:text-[#1C1917]'
                }`}
              >
                {latte.shortName}
              </button>
            );
          })}
        </div>

        {/* Main 12-Column Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Desktop Left Menu List + Thumbnails */}
          <div className="hidden lg:flex lg:col-span-4 flex-col justify-between gap-8">
            <div role="tablist" aria-label="시그니처 라떼 목록" className="divide-y divide-[#E4E0D8]">
              {SIGNATURE_LATTES.map((latte, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={latte.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveIndex(idx)}
                    className={`w-full flex items-center justify-between gap-3 px-4 py-4 text-left transition-colors cursor-pointer rounded-xl ${
                      isActive
                        ? 'bg-white text-[#1C1917] border border-[#E6E2DA]'
                        : 'text-[#6B655E] hover:text-[#1C1917] hover:bg-white/50 border border-transparent'
                    }`}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span
                        className={`text-xs font-semibold tabular-nums shrink-0 ${
                          isActive ? 'text-[#D62828]' : 'text-[#A8A29E]'
                        }`}
                      >
                        {latte.index}
                      </span>
                      <span className="text-sm font-medium truncate">{latte.fullName}</span>
                      {latte.badgeText && (
                        <span
                          className={`text-[11px] font-medium whitespace-nowrap shrink-0 ${
                            isActive ? 'text-[#D62828]' : 'text-[#8C857D]'
                          }`}
                        >
                          · {latte.badgeText}
                        </span>
                      )}
                    </div>
                    {isActive && <ArrowRight className="w-4 h-4 text-[#D62828] shrink-0" />}
                  </button>
                );
              })}
            </div>

            <div>
              <p className="text-[11px] font-semibold tracking-[0.14em] text-[#8C857D] mb-3">
                OTHER SIGNATURES · 01–05
              </p>
              <div className="grid grid-cols-4 gap-2.5">
                {otherLattes.map(({ item, idx }) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    aria-label={`${item.fullName} 보기`}
                    className="group relative aspect-square rounded-xl overflow-hidden border border-[#E6E2DA] bg-white cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D62828]"
                  >
                    <ResilientImage
                      src={item.image}
                      alt={item.fullName}
                      className="w-full h-full object-cover transition-transform duration-200 group-hover:scale-105"
                    />
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Right Editorial Detail Card */}
          <div className="lg:col-span-8 bg-white rounded-2xl border border-[#E6E2DA] p-5 sm:p-7 lg:p-8">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 lg:gap-8 items-center">
              <div className="md:col-span-6">
                <div className="aspect-[4/3] rounded-xl overflow-hidden bg-[#F2F0EC]">
                  <ResilientImage
                    src={current.image}
                    alt={current.fullName}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>

              <div className="md:col-span-6 flex flex-col justify-center">
                <div className="flex items-center justify-between gap-2 mb-2">
                  <p className="text-[11px] font-semibold tracking-[0.14em] text-[#8C857D]">
                    {current.chapterLabel}
                  </p>
                  {current.badgeText && (
                    <span className="text-xs font-semibold text-[#D62828] whitespace-nowrap">
                      {current.badgeText}
                    </span>
                  )}
                </div>

                <h3 className="font-editorial text-xl sm:text-2xl font-semibold text-[#1C1917] mb-3">
                  No.{current.index} {current.fullName}
                </h3>

                <p className="text-sm text-[#57534E] leading-relaxed mb-5">
                  {current.description}
                </p>

                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-medium text-[#78716C] pt-4 border-t border-[#EFECE5]">
                  {current.moods.map((mood, i) => (
                    <span key={mood} className="inline-flex items-center gap-3">
                      {i > 0 && <span aria-hidden="true" className="text-[#D6D1C7]">·</span>}
                      <span>{mood}</span>
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Flavor Profile Bar */}
            <div className="mt-7 pt-6 border-t border-[#EFECE5]">
              <p className="text-[11px] font-semibold tracking-[0.14em] text-[#8C857D] mb-4">
                FLAVOR PROFILE
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-5 gap-4">
                {current.flavors.map((flavor) => (
                  <div key={flavor.label} className="flex flex-col gap-1.5">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-medium text-[#44403C]">{flavor.label}</span>
                      <span
                        className={`text-[11px] font-semibold tabular-nums ${
                          flavor.highlight ? 'text-[#D62828]' : 'text-[#8C857D]'
                        }`}
                      >
                        {flavor.level}
                      </span>
                    </div>
                    <div className="h-1.5 w-full rounded-full bg-[#EFECE5] overflow-hidden">
                      <div
                        className={`h-full rounded-full transition-all duration-300 ${
                          flavor.highlight ? 'bg-[#D62828]' : 'bg-[#292724]'
                        }`}
                        style={{ width: `${flavor.percent}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
