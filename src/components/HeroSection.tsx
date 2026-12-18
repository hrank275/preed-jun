import { BRANCH_INFO } from '../data/branchData';
import { BrandLogo } from './BrandLogo';

export function HeroSection() {
  return (
    <section className="bg-gradient-to-br from-sky-blue to-electric-cyan py-12 md:py-section">
      <div className="max-w-6xl mx-auto px-gutter-md md:px-page-margin grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
        <div className="lg:col-span-7 flex flex-col items-start gap-gutter-lg">
          <a
            href={BRANCH_INFO.emergencyPhoneHref}
            className="inline-flex items-center gap-gutter-sm px-gutter-md py-2 rounded-full bg-light-primary text-light-on-primary shadow-sm transition-colors duration-state-change ease-state-change hover:bg-light-secondary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              emergency_share
            </span>
            <span className="font-label text-label-lg tabular-nums whitespace-nowrap">
              24시간 긴급 장례접수 {BRANCH_INFO.emergencyPhoneDisplay}
            </span>
          </a>

          <div className="flex flex-col gap-gutter-md">
            <h1 className="font-display text-display-lg-mobile md:text-display-lg text-deep-navy text-balance drop-shadow-sm">
              소중한 순간, 24시간 든든한 곁을 지킵니다
            </h1>

            <p className="font-body text-body-md md:text-body-lg text-light-on-surface max-w-prose text-pretty">
              웅진프리드라이프 부천중앙은 복잡한 온라인 절차 없이 전화 한 통으로 사전 상담부터 긴급 의전 배정까지 전현정 본부장이 직접 안내합니다.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-gutter-md pt-gutter-xs">
            <a
              href={BRANCH_INFO.directPhoneHref}
              className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3.5 rounded-full bg-light-primary text-light-on-primary font-label text-label-lg shadow-sm transition-colors duration-state-change ease-state-change hover:bg-light-secondary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary tabular-nums"
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                call
              </span>
              <span>
                {BRANCH_INFO.directorName} 바로 통화 ({BRANCH_INFO.directPhoneDisplay})
              </span>
            </a>
          </div>
        </div>

        {/* Business Card Summary Block */}
        <div className="lg:col-span-5">
          <article className="bg-light-surface-container-lowest rounded-xl p-gutter-lg md:p-gutter-xl border border-light-outline-variant/40 shadow-sm flex flex-col gap-gutter-lg">
            <header className="flex items-start justify-between gap-gutter-md pb-gutter-md border-b border-light-outline-variant/40">
              <div className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-md text-light-secondary">
                  {BRANCH_INFO.branchName}
                </span>
                <h2 className="font-headline text-headline-md text-deep-navy">
                  {BRANCH_INFO.directorName}
                </h2>
              </div>
              <BrandLogo className="h-11 w-auto object-contain shrink-0" />
            </header>

            <dl className="grid grid-cols-1 gap-gutter-md">
              <div className="flex items-start gap-gutter-sm">
                <span
                  className="material-symbols-outlined text-title-lg text-light-secondary shrink-0 mt-0.5"
                  aria-hidden="true"
                >
                  smartphone
                </span>
                <div className="flex flex-col gap-gutter-xs">
                  <dt className="font-label text-label-sm text-light-on-surface-variant">
                    직통 휴대전화
                  </dt>
                  <dd>
                    <a
                      href={BRANCH_INFO.directPhoneHref}
                      className="font-title text-title-md text-deep-navy tabular-nums hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary rounded-sm"
                    >
                      {BRANCH_INFO.directPhoneDisplay}
                    </a>
                  </dd>
                </div>
              </div>

              <div className="flex items-start gap-gutter-sm">
                <span
                  className="material-symbols-outlined text-title-lg text-light-secondary shrink-0 mt-0.5"
                  aria-hidden="true"
                >
                  call
                </span>
                <div className="flex flex-col gap-gutter-xs">
                  <dt className="font-label text-label-sm text-light-on-surface-variant">
                    지점 TEL / FAX
                  </dt>
                  <dd className="font-body text-body-md text-light-on-surface tabular-nums">
                    TEL {BRANCH_INFO.branchTel} · FAX {BRANCH_INFO.branchFax}
                  </dd>
                </div>
              </div>

              <div className="flex items-start gap-gutter-sm">
                <span
                  className="material-symbols-outlined text-title-lg text-light-secondary shrink-0 mt-0.5"
                  aria-hidden="true"
                >
                  location_on
                </span>
                <div className="flex flex-col gap-gutter-xs">
                  <dt className="font-label text-label-sm text-light-on-surface-variant">
                    지점 주소
                  </dt>
                  <dd className="font-body text-body-md text-light-on-surface text-pretty">
                    <a
                      href="#branch"
                      className="hover:text-deep-navy hover:underline transition-colors duration-state-change ease-state-change"
                    >
                      {BRANCH_INFO.address}
                    </a>
                  </dd>
                </div>
              </div>
            </dl>
          </article>
        </div>
      </div>
    </section>
  );
}
