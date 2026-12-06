import React, { useEffect, useRef } from 'react';
import { Language } from '../types';
import { X, User, Store, ArrowUpRight } from 'lucide-react';

// 正式上線網址
export const BEAT_PASS_APP_URL = 'https://app.beatpasstw.com';
export const BEAT_PASS_MERCHANT_URL = 'https://merchant.beatpasstw.com';

interface BeatPassChooserProps {
  open: boolean;
  onClose: () => void;
  language: Language;
}

// 點「BEAT PASS」按鈕時先問身分：用戶 → 用戶端 web app，場館 → 商家端後台
export const BeatPassChooser: React.FC<BeatPassChooserProps> = ({ open, onClose, language }) => {
  const isEn = language === 'en';
  const firstRef = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    firstRef.current?.focus();
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = prev;
    };
  }, [open, onClose]);

  if (!open) return null;

  const options = [
    {
      key: 'member',
      href: BEAT_PASS_APP_URL,
      icon: User,
      title: isEn ? 'I am a member' : '我是用戶',
      desc: isEn ? 'Browse venues, book classes, and check in with your QR code.' : '找場館、預約課程、用 QR Code 入場。',
      cta: isEn ? 'Open BEAT PASS' : '前往 BEAT PASS',
    },
    {
      key: 'venue',
      href: BEAT_PASS_MERCHANT_URL,
      icon: Store,
      title: isEn ? 'I am a venue' : '我是場館',
      desc: isEn ? 'Sign in to the BEAT Partner Portal: dashboard, scanner and reports.' : '登入場館後台：儀表板、掃碼核銷、財務報表。',
      cta: isEn ? 'Open Partner Portal' : '前往場館後台',
    },
  ];

  return (
    <div
      className="fixed inset-0 z-[70] flex items-center justify-center p-4 bg-[#141413]/50 backdrop-blur-sm"
      onClick={onClose}
      role="presentation"
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="beat-pass-chooser-title"
        className="w-full max-w-lg bg-[#F7F7F5] border border-[#E5E5DF] shadow-xl p-6 sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 mb-6">
          <div>
            <div className="text-xs uppercase font-mono tracking-widest text-[#FF9F1C] font-semibold mb-1">BEAT PASS</div>
            <h2 id="beat-pass-chooser-title" className="text-xl sm:text-2xl font-extrabold text-[#141413] tracking-tight">
              {isEn ? 'Are you a member or a venue?' : '你是用戶還是場館？'}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={isEn ? 'Close' : '關閉'}
            className="p-2 -mr-2 -mt-2 text-[#52524C] hover:text-[#141413] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {options.map((o, i) => (
            <a
              key={o.key}
              ref={i === 0 ? firstRef : undefined}
              href={o.href}
              target="_blank"
              rel="noopener"
              onClick={onClose}
              className="group flex flex-col p-5 bg-white border border-[#E5E5DF] hover:border-[#FF9F1C] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF9F1C] transition-colors"
            >
              <o.icon className="w-6 h-6 text-[#FF9F1C] mb-3" />
              <div className="text-lg font-bold text-[#141413] mb-1">{o.title}</div>
              <p className="text-sm text-[#6C6C66] leading-relaxed mb-4">{o.desc}</p>
              <span className="mt-auto inline-flex items-center gap-1.5 text-sm font-semibold text-[#141413] group-hover:text-[#FF9F1C] transition-colors">
                {o.cta}
                <ArrowUpRight className="w-4 h-4" />
              </span>
            </a>
          ))}
        </div>
      </div>
    </div>
  );
};
