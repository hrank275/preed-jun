import { useEffect, useState } from 'react';
import type { BrochureItem } from '../data/branchData';

interface BrochureModalProps {
  item: BrochureItem | null;
  onClose: () => void;
}

export function BrochureModal({ item, onClose }: BrochureModalProps) {
  const [copiedPhone, setCopiedPhone] = useState(false);

  useEffect(() => {
    setCopiedPhone(false);
  }, [item]);

  useEffect(() => {
    if (!item) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [item, onClose]);

  if (!item) return null;

  const handleCopyPhone = async () => {
    const cleanNumber = item.phoneDisplay.replace(/\./g, '-');
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(cleanNumber);
      } else {
        const temp = document.createElement('textarea');
        temp.value = cleanNumber;
        temp.setAttribute('readonly', '');
        temp.style.position = 'absolute';
        temp.style.left = '-9999px';
        document.body.appendChild(temp);
        temp.select();
        document.execCommand('copy');
        document.body.removeChild(temp);
      }
    } catch {
      // Fallback handled cleanly
    }
    setCopiedPhone(true);
    window.setTimeout(() => setCopiedPhone(false), 2500);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-gutter-md bg-light-scrim/50 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="brochure-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl bg-light-surface-container-lowest rounded-xl border border-light-outline-variant/50 shadow-lg overflow-hidden flex flex-col max-h-[90vh]"
        onClick={(e) => e.stopPropagation()}
      >
        <header className="flex items-start justify-between gap-gutter-md p-gutter-lg md:p-gutter-xl border-b border-light-outline-variant/40 bg-light-surface-container-low">
          <div className="flex items-start gap-gutter-md">
            <span className="inline-flex items-center justify-center w-10 h-10 rounded-md bg-light-primary-container text-light-on-primary-container shrink-0">
              <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                {item.icon}
              </span>
            </span>
            <div className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-sm text-light-secondary">{item.kicker}</span>
              <h3 id="brochure-modal-title" className="font-headline text-headline-md text-deep-navy">
                {item.title}
              </h3>
              <p className="font-label text-label-md text-light-on-surface-variant">
                {item.subtitle}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="상세 안내 닫기"
            className="inline-flex items-center justify-center w-10 h-10 rounded-full text-light-on-surface-variant hover:bg-light-surface-container-high hover:text-deep-navy transition-colors duration-state-change ease-state-change focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary shrink-0 cursor-pointer"
          >
            <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
              close
            </span>
          </button>
        </header>

        <div className="p-gutter-lg md:p-gutter-xl overflow-y-auto flex flex-col gap-gutter-lg">
          <p className="font-body text-body-md text-light-on-surface text-pretty">
            {item.description}
          </p>

          <div className="flex flex-col gap-gutter-sm">
            <h4 className="font-title text-title-md text-deep-navy">주요 구성 안내</h4>
            <dl className="divide-y divide-light-outline-variant/30 border border-light-outline-variant/40 rounded-lg bg-light-surface-container-lowest">
              {item.detailHighlights.map((highlight) => (
                <div
                  key={highlight.label}
                  className="p-gutter-md flex flex-col sm:flex-row sm:items-center sm:justify-between gap-gutter-xs"
                >
                  <dt className="font-label text-label-md text-deep-navy shrink-0">
                    {highlight.label}
                  </dt>
                  <dd className="font-body text-body-md text-light-on-surface-variant sm:text-right">
                    {highlight.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="flex flex-col gap-gutter-sm">
            <h4 className="font-title text-title-md text-deep-navy">상담 시 확인 사항</h4>
            <ul className="flex flex-col gap-gutter-sm">
              {item.detailNotes.map((note) => (
                <li
                  key={note}
                  className="flex items-start gap-gutter-sm font-body text-body-md text-light-on-surface-variant"
                >
                  <span
                    className="material-symbols-outlined text-title-md text-light-secondary shrink-0 mt-0.5"
                    aria-hidden="true"
                  >
                    check_circle
                  </span>
                  <span className="text-pretty">{note}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <footer className="p-gutter-lg border-t border-light-outline-variant/40 bg-light-surface-container-low flex flex-col sm:flex-row items-stretch sm:items-center justify-end gap-gutter-sm">
          <button
            type="button"
            onClick={handleCopyPhone}
            className="inline-flex items-center justify-center gap-gutter-xs px-gutter-md py-3 rounded-full bg-light-surface-container-lowest border border-light-outline-variant/60 text-deep-navy font-label text-label-md tabular-nums transition-colors duration-state-change ease-state-change hover:bg-light-surface-container focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary cursor-pointer"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              {copiedPhone ? 'check' : 'content_copy'}
            </span>
            <span>{copiedPhone ? '번호 복사 완료' : `번호 복사 (${item.phoneDisplay})`}</span>
          </button>

          <a
            href={item.phoneHref}
            className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded-full bg-light-primary text-light-on-primary font-label text-label-lg tabular-nums transition-colors duration-state-change ease-state-change hover:bg-light-secondary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              call
            </span>
            <span>전화 상담 연결</span>
          </a>
        </footer>
      </div>
    </div>
  );
}
