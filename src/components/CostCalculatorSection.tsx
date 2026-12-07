import { useState } from 'react';
import { ChevronDown, Minus, Plus } from 'lucide-react';
import { SEPARATE_COST_DETAILS } from '../data/gamsungData';

const MIN_PYEONG = 10;
const MAX_PYEONG = 40;
const BASE_INTERIOR_COST = 2200; // 만원 (10평 기준)
const EXTRA_COST_PER_PYEONG = 180; // 만원
const EQUIPMENT_COST = 3200;
const SIGNAGE_COST = 550;
const INITIAL_SUPPLIES_COST = 350;

export function CostCalculatorSection() {
  const [pyeong, setPyeong] = useState(10);
  const [showSeparate, setShowSeparate] = useState(false);

  const interiorCost = BASE_INTERIOR_COST + (pyeong - MIN_PYEONG) * EXTRA_COST_PER_PYEONG;
  const totalCost = interiorCost + EQUIPMENT_COST + SIGNAGE_COST + INITIAL_SUPPLIES_COST;

  const decrease = () => setPyeong((prev) => Math.max(MIN_PYEONG, prev - 1));
  const increase = () => setPyeong((prev) => Math.min(MAX_PYEONG, prev + 1));

  return (
    <section id="calculator" className="bg-[#F2F0EB] pb-16 lg:pb-24">
      <div className="max-w-[1152px] mx-auto px-5 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Left Panel: Interactive Pyeong Selector */}
          <div className="lg:col-span-5 bg-white rounded-2xl border border-[#E6E2DA] p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <p className="text-[11px] font-semibold tracking-[0.14em] text-[#B91C1C] mb-2">
                COST CALCULATOR
              </p>
              <h3 className="font-editorial text-xl sm:text-2xl font-semibold text-[#1C1917] mb-1.5">
                평수별 예상 창업 비용
              </h3>
              <p className="text-xs text-[#78716C] tabular-nums mb-6">
                10평 기준 6,300만원 · 추가 1평당 180만원
              </p>

              {/* Highlighted Result Box */}
              <div className="bg-[#FAF9F6] border border-[#EFECE5] rounded-xl p-5 mb-6">
                <p className="text-xs text-[#78716C] mb-1.5">예상 창업 비용</p>
                <div className="flex items-baseline justify-between gap-3">
                  <span className="text-3xl sm:text-[34px] font-bold tracking-tight text-[#D62828] tabular-nums">
                    {totalCost.toLocaleString('ko-KR')}만원
                  </span>
                  <span className="text-xs font-medium text-[#57534E] tabular-nums shrink-0">
                    {pyeong}평 기준
                  </span>
                </div>
              </div>
            </div>

            {/* Stepper & Range Control */}
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-medium text-[#57534E]">매장 평수 선택</span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={decrease}
                    disabled={pyeong <= MIN_PYEONG}
                    aria-label="평수 줄이기"
                    className="w-8 h-8 rounded-lg border border-[#E6E2DA] bg-[#FAF9F6] flex items-center justify-center text-[#1C1917] hover:bg-[#EFECE5] disabled:opacity-40 transition-colors cursor-pointer"
                  >
                    <Minus className="w-3.5 h-3.5" />
                  </button>
                  <span className="min-w-[48px] text-center text-sm font-semibold text-[#1C1917] tabular-nums">
                    {pyeong}평
                  </span>
                  <button
                    type="button"
                    onClick={increase}
                    disabled={pyeong >= MAX_PYEONG}
                    aria-label="평수 늘리기"
                    className="w-8 h-8 rounded-lg border border-[#E6E2DA] bg-[#FAF9F6] flex items-center justify-center text-[#1C1917] hover:bg-[#EFECE5] disabled:opacity-40 transition-colors cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              <input
                type="range"
                min={MIN_PYEONG}
                max={MAX_PYEONG}
                step={1}
                value={pyeong}
                onChange={(e) => setPyeong(Number(e.target.value))}
                aria-label="매장 평수 슬라이더"
                className="w-full gamsung-slider"
              />

              <div className="flex items-center justify-between mt-3 text-xs text-[#78716C] tabular-nums">
                {[10, 25, 40].map((preset) => (
                  <button
                    key={preset}
                    type="button"
                    onClick={() => setPyeong(preset)}
                    className={`px-2 py-0.5 rounded transition-colors cursor-pointer ${
                      pyeong === preset
                        ? 'font-semibold text-[#D62828]'
                        : 'hover:text-[#1C1917]'
                    }`}
                  >
                    {preset}평
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Right Panel: Detailed Breakdown Table */}
          <div className="lg:col-span-7 bg-white rounded-2xl border border-[#E6E2DA] p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <div className="flex flex-wrap items-baseline justify-between gap-2 pb-4 border-b border-[#EFECE5]">
                <h3 className="text-base sm:text-lg font-semibold text-[#1C1917] tabular-nums">
                  {pyeong}평 기준 상세 투자 비용
                </h3>
                <span className="text-xs text-[#8C857D]">단위: 만원 (VAT 별도)</span>
              </div>

              <dl className="divide-y divide-[#F2EFE9] text-sm">
                <div className="py-3.5 flex items-center justify-between gap-4">
                  <dt className="flex flex-wrap items-center gap-x-2.5 gap-y-0.5 text-[#44403C]">
                    <span className="font-medium">가맹비</span>
                    <span className="text-xs font-semibold text-[#D62828]">
                      기간 한정 특별 면제
                    </span>
                  </dt>
                  <dd className="tabular-nums text-right shrink-0">
                    <span className="line-through text-[#A8A29E] mr-2">500만원</span>
                    <span className="font-semibold text-[#D62828]">면제</span>
                  </dd>
                </div>

                <div className="py-3.5 flex items-center justify-between gap-4">
                  <dt className="flex flex-wrap items-center gap-x-2.5 gap-y-0.5 text-[#44403C]">
                    <span className="font-medium">교육비</span>
                    <span className="text-xs font-semibold text-[#D62828]">
                      본사 교육 지원 특별 면제
                    </span>
                  </dt>
                  <dd className="tabular-nums text-right shrink-0">
                    <span className="line-through text-[#A8A29E] mr-2">300만원</span>
                    <span className="font-semibold text-[#D62828]">면제</span>
                  </dd>
                </div>

                <div className="py-3.5 flex items-center justify-between gap-4">
                  <dt className="text-[#44403C] font-medium">인테리어 ({pyeong}평)</dt>
                  <dd className="font-semibold text-[#1C1917] tabular-nums">
                    {interiorCost.toLocaleString('ko-KR')}만원
                  </dd>
                </div>

                <div className="py-3.5 flex items-center justify-between gap-4">
                  <dt className="text-[#44403C] font-medium">기기 · 장비</dt>
                  <dd className="font-semibold text-[#1C1917] tabular-nums">
                    {EQUIPMENT_COST.toLocaleString('ko-KR')}만원
                  </dd>
                </div>

                <div className="py-3.5 flex items-center justify-between gap-4">
                  <dt className="text-[#44403C] font-medium">간판</dt>
                  <dd className="font-semibold text-[#1C1917] tabular-nums">
                    {SIGNAGE_COST.toLocaleString('ko-KR')}만원
                  </dd>
                </div>

                <div className="py-3.5 flex items-center justify-between gap-4">
                  <dt className="text-[#44403C] font-medium">초도비품</dt>
                  <dd className="font-semibold text-[#1C1917] tabular-nums">
                    {INITIAL_SUPPLIES_COST.toLocaleString('ko-KR')}만원
                  </dd>
                </div>
              </dl>
            </div>

            <div className="mt-4 pt-4 border-t border-[#E6E2DA]">
              <div className="flex items-center justify-between bg-[#FAF9F6] rounded-xl px-4 py-3.5 mb-3">
                <span className="text-sm font-semibold text-[#1C1917]">예상 합계 (면제 반영)</span>
                <span className="text-lg sm:text-xl font-bold text-[#D62828] tabular-nums">
                  {totalCost.toLocaleString('ko-KR')}만원
                </span>
              </div>

              <div className="border border-[#EFECE5] rounded-xl overflow-hidden">
                <button
                  type="button"
                  onClick={() => setShowSeparate((prev) => !prev)}
                  aria-expanded={showSeparate}
                  className="w-full flex items-center justify-between gap-2 px-4 py-3 text-left text-xs font-medium text-[#57534E] hover:text-[#1C1917] bg-[#FAF9F6]/60 transition-colors cursor-pointer"
                >
                  <span>별도 사항 (CCTV·냉난방기·철거·전기증설·VAT 등)</span>
                  <ChevronDown
                    className={`w-4 h-4 shrink-0 transition-transform duration-200 ${
                      showSeparate ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {showSeparate && (
                  <ul className="px-4 py-3 bg-white border-t border-[#EFECE5] space-y-1.5 text-xs text-[#6B655E] leading-relaxed">
                    {SEPARATE_COST_DETAILS.map((note) => (
                      <li key={note}>· {note}</li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
