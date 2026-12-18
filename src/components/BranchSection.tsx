import { useEffect, useRef, useState } from 'react';
import { BRANCH_INFO } from '../data/branchData';

export function BranchSection() {
  const [copied, setCopied] = useState(false);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  const handleCopyAddress = async () => {
    const addressText = BRANCH_INFO.address;
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(addressText);
      } else {
        const temp = document.createElement('textarea');
        temp.value = addressText;
        temp.setAttribute('readonly', '');
        temp.style.position = 'absolute';
        temp.style.left = '-9999px';
        document.body.appendChild(temp);
        temp.select();
        document.execCommand('copy');
        document.body.removeChild(temp);
      }
    } catch {
      // Fallback visual confirmation still updates cleanly
    }

    setCopied(true);
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
    }
    timerRef.current = window.setTimeout(() => {
      setCopied(false);
    }, 2500);
  };

  return (
    <section id="branch" className="py-section">
      <div className="max-w-6xl mx-auto px-gutter-md md:px-page-margin flex flex-col gap-gutter-xl">
        <div className="flex flex-col gap-gutter-sm max-w-2xl">
          <span className="font-label text-label-md text-light-secondary">
            BRANCH &amp; DIRECTIONS
          </span>
          <h2 className="font-headline text-headline-md md:text-headline-lg text-deep-navy text-balance">
            부천중앙 지점 오시는 길
          </h2>
        </div>

        <div className="bg-light-surface-container-lowest rounded-xl p-gutter-lg md:p-gutter-xl border border-light-outline-variant/40 shadow-sm grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
          <div className="lg:col-span-7 flex flex-col gap-gutter-lg">
            <div className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-md text-light-secondary">
                {BRANCH_INFO.brandKorean} {BRANCH_INFO.branchName}
              </span>
              <h3 className="font-title text-title-lg text-deep-navy">{BRANCH_INFO.address}</h3>
            </div>

            <div className="flex flex-wrap items-center gap-gutter-md">
              <button
                id="copy-address-btn"
                type="button"
                onClick={handleCopyAddress}
                className="inline-flex items-center justify-center gap-gutter-sm px-gutter-md py-2.5 rounded-full bg-light-primary-container text-light-on-primary-container font-label text-label-lg transition-colors duration-state-change ease-state-change hover:bg-light-secondary-container focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary cursor-pointer"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  {copied ? 'check' : 'content_copy'}
                </span>
                <span>{copied ? '복사 완료' : '주소 복사'}</span>
              </button>

              <span
                role="status"
                aria-live="polite"
                className={`font-label text-label-md text-light-secondary ${
                  copied ? 'inline-block' : 'hidden'
                }`}
              >
                주소가 복사되었습니다.
              </span>
            </div>

            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md pt-gutter-md border-t border-light-outline-variant/30">
              <li className="flex items-start gap-gutter-sm">
                <span
                  className="material-symbols-outlined text-title-lg text-light-secondary shrink-0 mt-0.5"
                  aria-hidden="true"
                >
                  train
                </span>
                <div className="flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-md text-deep-navy">지하철 이용 시</span>
                  <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                    {BRANCH_INFO.subwayGuide}
                  </p>
                </div>
              </li>
              <li className="flex items-start gap-gutter-sm">
                <span
                  className="material-symbols-outlined text-title-lg text-light-secondary shrink-0 mt-0.5"
                  aria-hidden="true"
                >
                  schedule
                </span>
                <div className="flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-md text-deep-navy">방문 상담 안내</span>
                  <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                    {BRANCH_INFO.visitGuide}
                  </p>
                </div>
              </li>
            </ul>
          </div>

          <dl className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-gutter-md pt-gutter-md lg:pt-0 border-t lg:border-t-0 lg:border-l border-light-outline-variant/40 lg:pl-gutter-xl">
            <div className="flex flex-col gap-gutter-xs">
              <dt className="font-label text-label-sm text-light-on-surface-variant">
                {BRANCH_INFO.directorName} 직통
              </dt>
              <dd>
                <a
                  href={BRANCH_INFO.directPhoneHref}
                  className="font-title text-title-md text-deep-navy tabular-nums hover:underline"
                >
                  {BRANCH_INFO.directPhoneDisplay}
                </a>
              </dd>
            </div>

            <div className="flex flex-col gap-gutter-xs">
              <dt className="font-label text-label-sm text-light-on-surface-variant">
                24시간 긴급 장례접수
              </dt>
              <dd>
                <a
                  href={BRANCH_INFO.emergencyPhoneHref}
                  className="font-title text-title-md text-deep-navy tabular-nums hover:underline"
                >
                  {BRANCH_INFO.emergencyPhoneDisplay}
                </a>
              </dd>
            </div>

            <div className="flex flex-col gap-gutter-xs">
              <dt className="font-label text-label-sm text-light-on-surface-variant">
                지점 전화 / 팩스
              </dt>
              <dd className="font-body text-body-md text-light-on-surface tabular-nums">
                TEL {BRANCH_INFO.branchTel} / FAX {BRANCH_INFO.branchFax}
              </dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  );
}
