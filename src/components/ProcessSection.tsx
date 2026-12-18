import { PROCESS_STEPS } from '../data/branchData';

export function ProcessSection() {
  return (
    <section
      id="process"
      className="py-section bg-light-surface-container-low border-y border-light-outline-variant/30"
    >
      <div className="max-w-6xl mx-auto px-gutter-md md:px-page-margin flex flex-col gap-gutter-xl">
        <div className="flex flex-col gap-gutter-sm max-w-2xl">
          <span className="font-label text-label-md text-light-secondary">SERVICE PROCESS</span>
          <h2 className="font-headline text-headline-md md:text-headline-lg text-deep-navy text-balance">
            진행 절차
          </h2>
          <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
            복잡한 절차 없이 전화 접수만으로 전담 인력이 배정되어 처음부터 끝까지 함께합니다.
          </p>
        </div>

        <ol className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch">
          {PROCESS_STEPS.map((item) => (
            <li
              key={item.step}
              className="bg-light-surface-container-lowest rounded-lg p-gutter-lg border border-light-outline-variant/40 shadow-sm flex flex-col gap-gutter-sm"
            >
              <div className="flex items-center gap-gutter-sm">
                <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-light-primary text-light-on-primary font-label text-label-lg tabular-nums shrink-0">
                  {item.step}
                </span>
                <h3 className="font-title text-title-md text-deep-navy">{item.title}</h3>
              </div>
              <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                {item.description}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
