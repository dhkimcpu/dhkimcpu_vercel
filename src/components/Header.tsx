import { useState } from 'react';
import { Menu, X } from 'lucide-react';

interface HeaderProps {
  onOpenConsultation: (sourceLabel?: string) => void;
}

const NAV_LINKS = [
  { href: '#brand-story', label: '브랜드 스토리' },
  { href: '#signature', label: '시그니처 메뉴' },
  { href: '#space', label: '공간·굿즈' },
  { href: '#benefits', label: '창업 안내' },
  { href: '#calculator', label: '비용 계산기' },
];

export function Header({ onOpenConsultation }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-[#FAF9F6]/95 backdrop-blur-sm border-b border-[#E6E2DA]">
      <div className="max-w-[1152px] mx-auto px-5 sm:px-6 h-13 md:h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="#hero"
          className="font-editorial text-lg font-bold tracking-tight text-[#1C1917] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D62828]"
        >
          감성커피
        </a>

        {/* Zone 2: 5 Concise Single-Line Nav Links (Desktop) */}
        <nav
          aria-label="주요 메뉴"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#57534E]"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="hover:text-[#1C1917] hover:underline underline-offset-4 decoration-[#D62828]/50 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D62828]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single Primary Action (Desktop) / Compact Actions (Mobile) */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#calculator"
            className="md:hidden text-xs font-medium text-[#D62828] hover:text-[#B81F1F] whitespace-nowrap shrink-0"
          >
            비용계산
          </a>
          <button
            type="button"
            onClick={() => onOpenConsultation('상단 창업 문의하기')}
            className="hidden md:inline-flex items-center justify-center px-5 py-2.5 text-xs font-semibold text-white bg-[#D62828] hover:bg-[#B81F1F] rounded-full transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D62828]"
          >
            창업 문의하기
          </button>
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? '메뉴 닫기' : '메뉴 열기'}
            aria-expanded={mobileMenuOpen}
            className="md:hidden inline-flex items-center justify-center w-9 h-9 rounded-lg text-[#1C1917] hover:bg-[#EFECE5] transition-colors"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-[#E6E2DA] bg-[#FAF9F6] px-5 py-4">
          <nav className="flex flex-col gap-1" aria-label="모바일 메뉴">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="py-2.5 text-sm font-medium text-[#1C1917] hover:text-[#D62828] border-b border-[#EFECE5] last:border-b-0 transition-colors"
              >
                {item.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenConsultation('모바일 메뉴 창업상담');
              }}
              className="mt-3 w-full py-3 text-sm font-semibold text-white bg-[#D62828] hover:bg-[#B81F1F] rounded-xl transition-colors"
            >
              창업 문의하기
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
