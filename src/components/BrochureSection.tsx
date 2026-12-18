import { BROCHURE_ITEMS, type BrochureItem } from '../data/branchData';

interface BrochureSectionProps {
  onSelectBrochure: (item: BrochureItem) => void;
}

export function BrochureSection({ onSelectBrochure }: BrochureSectionProps) {
  return (
    <section id="brochure" className="py-section">
      <div className="max-w-6xl mx-auto px-gutter-md md:px-page-margin flex flex-col gap-gutter-xl">
        <div className="flex flex-col gap-gutter-sm max-w-2xl">
          <span className="font-label text-label-md text-light-secondary">
            PRODUCT BROCHURE SUMMARY
          </span>
          <h2 className="font-headline text-headline-md md:text-headline-lg text-deep-navy text-balance">
            상품소개서 요약
          </h2>
          <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
            웅진프리드라이프의 핵심 상조·장례·전환 서비스를 한눈에 확인하실 수 있는 요약 브로슈어입니다. 세부 조건과 혜택은 전화 상담을 통해 상세히 안내해 드립니다.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg items-stretch">
          {BROCHURE_ITEMS.map((item) => (
            <article
              key={item.id}
              className="h-full bg-light-surface-container-lowest rounded-lg p-gutter-lg md:p-gutter-xl border border-light-outline-variant/40 shadow-sm flex flex-col justify-between gap-gutter-lg transition-transform duration-state-change ease-state-change hover:-translate-y-0.5"
            >
              <button
                type="button"
                onClick={() => onSelectBrochure(item)}
                className="text-left flex flex-col gap-gutter-md w-full cursor-pointer rounded-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-light-primary group"
                aria-label={`${item.title} 상세 안내 보기`}
              >
                <header className="flex items-start justify-between gap-gutter-md w-full">
                  <div className="flex flex-col gap-gutter-xs">
                    <span className="font-label text-label-sm text-light-secondary">
                      {item.kicker}
                    </span>
                    <h3 className="font-title text-title-lg text-deep-navy group-hover:underline">
                      {item.title}
                    </h3>
                    <p className="font-label text-label-md text-light-on-surface-variant">
                      {item.subtitle}
                    </p>
                  </div>
                  <span className="inline-flex items-center justify-center w-10 h-10 rounded-md bg-light-primary-container text-light-on-primary-container shrink-0 transition-colors duration-state-change ease-state-change group-hover:bg-light-secondary-container">
                    <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                      {item.icon}
                    </span>
                  </span>
                </header>
                <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                  {item.description}
                </p>
              </button>

              <footer className="pt-gutter-md border-t border-light-outline-variant/30">
                <a
                  href={item.phoneHref}
                  className="inline-flex items-center justify-center gap-gutter-sm w-full px-gutter-md py-3 rounded-full bg-light-primary-container text-light-on-primary-container font-label text-label-lg transition-colors duration-state-change ease-state-change hover:bg-light-secondary-container focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                >
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                    call
                  </span>
                  <span>전화 상담 연결</span>
                </a>
              </footer>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
