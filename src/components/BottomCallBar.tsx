import { BRANCH_INFO } from '../data/branchData';

export function BottomCallBar() {
  return (
    <div className="fixed bottom-0 inset-x-0 z-50 bg-light-surface-container-lowest border-t border-light-outline-variant/50 p-gutter-sm md:py-3 shadow-sm">
      <div className="max-w-6xl mx-auto md:px-page-margin flex items-center justify-between gap-gutter-md">
        <div className="hidden md:flex items-center gap-gutter-sm">
          <span className="font-title text-title-md text-deep-navy">
            {BRANCH_INFO.brandTitle} · {BRANCH_INFO.branchName}
          </span>
          <span className="font-label text-label-md text-light-on-surface-variant">
            {BRANCH_INFO.directorName} 전화 연결
          </span>
        </div>
        <div className="grid grid-cols-2 gap-gutter-sm w-full md:w-auto md:flex md:items-center md:gap-gutter-md">
          <a
            href={BRANCH_INFO.emergencyPhoneHref}
            className="inline-flex items-center justify-center gap-gutter-xs py-3 px-gutter-sm md:px-gutter-lg rounded-full bg-light-secondary text-light-on-secondary font-label text-label-md tabular-nums transition-colors duration-state-change ease-state-change hover:bg-light-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-secondary whitespace-nowrap"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              emergency_share
            </span>
            <span>긴급접수 {BRANCH_INFO.emergencyPhoneDisplay}</span>
          </a>
          <a
            href={BRANCH_INFO.directPhoneHref}
            className="inline-flex items-center justify-center gap-gutter-xs py-3 px-gutter-sm md:px-gutter-lg rounded-full bg-light-primary text-light-on-primary font-label text-label-md tabular-nums transition-colors duration-state-change ease-state-change hover:bg-light-secondary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary whitespace-nowrap"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              call
            </span>
            <span>직통 {BRANCH_INFO.directPhoneDisplay}</span>
          </a>
        </div>
      </div>
    </div>
  );
}
