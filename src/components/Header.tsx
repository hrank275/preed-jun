import { BRANCH_INFO } from '../data/branchData';
import { BrandLogo } from './BrandLogo';

export function Header() {
  return (
    <header className="sticky top-0 z-40 bg-light-surface-container-lowest/95 backdrop-blur-xs border-b border-light-outline-variant/40">
      <div className="max-w-6xl mx-auto px-gutter-md md:px-page-margin h-16 flex items-center justify-between gap-gutter-md">
        <a
          href="#top"
          className="flex items-center gap-gutter-sm text-deep-navy shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary rounded-sm"
        >
          <BrandLogo className="h-10 w-auto object-contain shrink-0" />
          <span className="font-title text-title-md text-deep-navy tracking-tight whitespace-nowrap shrink-0">
            {BRANCH_INFO.branchName}
          </span>
        </a>

        <nav aria-label="주요 섹션 이동" className="hidden md:flex items-center gap-gutter-xl">
          <a
            href="#brochure"
            className="font-label text-label-lg text-light-on-surface-variant hover:text-deep-navy transition-colors duration-state-change ease-state-change whitespace-nowrap shrink-0"
          >
            상품소개서
          </a>
          <a
            href="#process"
            className="font-label text-label-lg text-light-on-surface-variant hover:text-deep-navy transition-colors duration-state-change ease-state-change whitespace-nowrap shrink-0"
          >
            24시간 접수
          </a>
          <a
            href="#branch"
            className="font-label text-label-lg text-light-on-surface-variant hover:text-deep-navy transition-colors duration-state-change ease-state-change whitespace-nowrap shrink-0"
          >
            오시는 길
          </a>
        </nav>

        <a
          href={BRANCH_INFO.directPhoneHref}
          className="inline-flex items-center justify-center gap-gutter-xs px-gutter-md py-2 rounded-full bg-light-primary text-light-on-primary font-label text-label-lg shadow-sm transition-colors duration-state-change ease-state-change hover:bg-light-secondary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary shrink-0 whitespace-nowrap"
        >
          <span className="material-symbols-outlined text-title-md" aria-hidden="true">
            call
          </span>
          <span>본부장 직통</span>
        </a>
      </div>
    </header>
  );
}
