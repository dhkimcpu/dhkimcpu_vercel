import { useEffect, useState } from 'react';
import { X, ExternalLink, Copy, Check, Loader2 } from 'lucide-react';
import { GOOGLE_FORM_EDIT_URL, GOOGLE_FORM_EMBED_URL } from '../data/gamsungData';

export interface ConsultationPrefill {
  name?: string;
  phone?: string;
  region?: string;
  area?: string;
  sourceLabel?: string;
}

interface ConsultationModalProps {
  isOpen: boolean;
  onClose: () => void;
  prefill?: ConsultationPrefill | null;
}

export function ConsultationModal({ isOpen, onClose, prefill }: ConsultationModalProps) {
  const [isFrameLoaded, setIsFrameLoaded] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!isOpen) {
      setIsFrameLoaded(false);
      setCopied(false);
      return;
    }

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const hasPrefillData = Boolean(
    prefill && (prefill.name || prefill.phone || prefill.region || prefill.area)
  );

  const summaryText = [
    prefill?.name ? `성함: ${prefill.name}` : '',
    prefill?.phone ? `연락처: ${prefill.phone}` : '',
    prefill?.region ? `희망 지역: ${prefill.region}` : '',
    prefill?.area ? `예상 평수: ${prefill.area}` : '',
  ]
    .filter(Boolean)
    .join(' / ');

  const handleCopySummary = async () => {
    if (!summaryText) return;
    try {
      await navigator.clipboard.writeText(summaryText);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-[#1A1918]/70 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="consultation-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          onClose();
        }
      }}
    >
      <div className="relative flex flex-col w-full max-w-3xl h-[88vh] max-h-[820px] bg-[#FAF9F6] rounded-2xl border border-[#E6E2DA] shadow-2xl overflow-hidden">
        {/* Modal Header */}
        <div className="flex items-center justify-between gap-4 px-5 sm:px-6 py-4 bg-white border-b border-[#E6E2DA] shrink-0">
          <div className="min-w-0">
            <p className="text-[11px] font-medium tracking-[0.14em] text-[#D62828] uppercase">
              1:1 FRANCHISE CONSULTATION
            </p>
            <h2
              id="consultation-modal-title"
              className="font-editorial text-lg sm:text-xl font-semibold text-[#1C1917] truncate"
            >
              감성커피 창업상담 신청서
            </h2>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <a
              href={GOOGLE_FORM_EDIT_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-[#57534E] hover:text-[#1C1917] bg-[#F2F0EC] hover:bg-[#E7E4DC] rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D62828]"
            >
              <span>새 창에서 열기</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
            <button
              type="button"
              onClick={onClose}
              aria-label="창업상담 창 닫기"
              className="inline-flex items-center justify-center w-9 h-9 rounded-lg text-[#57534E] hover:text-[#1C1917] hover:bg-[#F2F0EC] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D62828]"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Optional pre-filled memo banner if user came from bottom quick form */}
        {hasPrefillData && (
          <div className="flex flex-wrap items-center justify-between gap-2 px-5 sm:px-6 py-2.5 bg-[#F2F0EC] border-b border-[#E6E2DA] text-xs text-[#44403C] shrink-0">
            <div className="min-w-0 truncate">
              <span className="font-semibold text-[#1C1917] mr-2">입력하신 내용</span>
              <span>{summaryText}</span>
            </div>
            <button
              type="button"
              onClick={handleCopySummary}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-white border border-[#DED9CE] text-[#1C1917] hover:bg-[#FAF9F6] transition-colors whitespace-nowrap shrink-0"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-[#D62828]" />
                  <span>복사됨</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  <span>내용 복사</span>
                </>
              )}
            </button>
          </div>
        )}

        {/* Embedded Google Form Area */}
        <div className="relative flex-1 bg-white">
          {!isFrameLoaded && (
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-[#FAF9F6] text-[#6B655E]">
              <Loader2 className="w-6 h-6 animate-spin text-[#D62828]" />
              <p className="text-sm">구글 폼 창업상담 화면을 불러오는 중입니다...</p>
            </div>
          )}
          <iframe
            title="감성커피 창업상담 구글 폼"
            src={GOOGLE_FORM_EMBED_URL}
            onLoad={() => setIsFrameLoaded(true)}
            className="w-full h-full border-0"
            allowFullScreen
          />
        </div>

        {/* Quiet Modal Footer */}
        <div className="flex flex-wrap items-center justify-between gap-2 px-5 sm:px-6 py-3 bg-[#FAF9F6] border-t border-[#E6E2DA] text-xs text-[#6B655E] shrink-0">
          <span>가맹 문의 대표번호 02-401-1966 · 평일 09:00–18:00</span>
          <a
            href={GOOGLE_FORM_EDIT_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#D62828] hover:underline font-medium whitespace-nowrap"
          >
            폼이 보이지 않을 경우 직접 열기
          </a>
        </div>
      </div>
    </div>
  );
}
