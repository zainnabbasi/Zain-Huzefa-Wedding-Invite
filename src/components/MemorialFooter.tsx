import { WEDDING_DATA } from '../data/invitation';
import { ScrollReveal } from './ScrollReveal';

export function MemorialFooter() {
  return (
    <footer
      id="tribute"
      aria-labelledby="memorial-heading"
      className="paper-grain scroll-mt-16 border-t border-[#DFC9D7] bg-[linear-gradient(180deg,_#FAF4F7_0%,_#F2E3EC_60%,_#EBD7E4_100%)] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-3xl px-5 text-center sm:px-8">
        <ScrollReveal>
          {/* Delicate botanical diamond divider */}
          <div
            aria-hidden="true"
            className="mx-auto flex items-center justify-center gap-3 text-[#C5A059]"
          >
            <span className="h-px w-12 bg-[#C5A059]/60" />
            <span className="h-1.5 w-1.5 rotate-45 bg-[#8A6518]" />
            <span className="h-px w-12 bg-[#C5A059]/60" />
          </div>

          <p className="mt-6 text-xs tracking-[0.2em] text-[#8A6518]">
            Forever in Our Prayers
          </p>

          <h2
            id="memorial-heading"
            className="mt-2 font-script text-4xl text-[#4B1D42] sm:text-5xl"
          >
            {WEDDING_DATA.memorial.heading}
          </h2>

          <p className="mx-auto mt-4 max-w-xl text-sm italic leading-relaxed text-[#6E5265] sm:text-[15px]">
            {WEDDING_DATA.memorial.note}
          </p>

          {/* Honored Elders */}
          <div className="mx-auto mt-8 grid max-w-xl grid-cols-1 gap-4 border-y border-[#DFC9D7] py-6 sm:grid-cols-2 sm:gap-0 sm:divide-x sm:divide-[#DFC9D7]">
            {WEDDING_DATA.memorial.honorees.map((name) => (
              <div key={name} className="px-4 py-1">
                <p className="font-editorial text-base font-medium text-[#2E192B] sm:text-[17px]">
                  {name}
                </p>
              </div>
            ))}
          </div>

          {/* Closing Regards */}
          <div className="mt-14">
            <p className="text-xs tracking-[0.18em] text-[#6E5265]">
              With Warm Regards &amp; Duas
            </p>
            <p className="mt-2 font-editorial text-xl font-medium text-[#4B1D42] sm:text-2xl">
              {WEDDING_DATA.lineage.familyName}
            </p>
            <p className="mt-1.5 text-sm text-[#6E5265]">
              Hosted by {WEDDING_DATA.lineage.hostLine}
            </p>

            <p className="mt-8 font-script text-4xl text-[#8A6518] sm:text-[2.75rem]">
              {WEDDING_DATA.couple.groomFirst} &amp; {WEDDING_DATA.couple.brideFirst}
            </p>
            <p className="mt-2 text-xs tracking-[0.18em] text-[#6E5265] tabular-nums">
              {WEDDING_DATA.couple.dateRange} · {WEDDING_DATA.couple.city}
            </p>
          </div>
        </ScrollReveal>
      </div>
    </footer>
  );
}
