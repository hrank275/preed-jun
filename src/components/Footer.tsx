import { BRANCH_INFO } from '../data/branchData';
import { BrandLogo } from './BrandLogo';

export function Footer() {
  return (
    <footer className="bg-light-surface-container-low border-t border-light-outline-variant/40 py-gutter-xl">
      <div className="max-w-6xl mx-auto px-gutter-md md:px-page-margin flex flex-col md:flex-row md:items-center justify-between gap-gutter-md">
        <div className="flex flex-col gap-gutter-sm">
          <div className="flex items-center gap-gutter-sm">
            <span className="inline-flex items-center bg-light-surface-container-lowest px-gutter-sm py-1 rounded-sm border border-light-outline-variant/30">
              <BrandLogo className="h-8 w-auto object-contain shrink-0" />
            </span>
            <p className="font-title text-title-md text-deep-navy">{BRANCH_INFO.branchName}</p>
          </div>
          <p className="font-label text-label-md text-light-on-surface-variant">
            {BRANCH_INFO.directorName} · {BRANCH_INFO.address}
          </p>
        </div>
        <div className="flex items-center gap-gutter-sm">
          <span className="font-label text-label-md text-light-on-surface-variant">
            24시간 긴급 장례접수
          </span>
          <a
            href={BRANCH_INFO.emergencyPhoneHref}
            className="font-title text-title-md text-deep-navy tabular-nums hover:underline"
          >
            {BRANCH_INFO.emergencyPhoneDisplay}
          </a>
        </div>
      </div>
    </footer>
  );
}
