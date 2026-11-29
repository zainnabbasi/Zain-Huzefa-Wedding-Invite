import { useState } from 'react';
import { ArrowDown } from 'lucide-react';
import { WEDDING_DATA } from '../data/invitation';
import { DEFAULT_GUEST_GREETING } from '../utils/invitationLogic';
import { BismillahEmblem } from './BismillahEmblem';
import { NikahCountdown } from './NikahCountdown';
import { ScrollReveal } from './ScrollReveal';

interface MonogramHeroProps {
  guestName: string;
}

export function MonogramHero({ guestName }: MonogramHeroProps) {
  const [archError, setArchError] = useState(false);
  const isPersonalized = guestName !== DEFAULT_GUEST_GREETING;

  return (
    <section
      id="invitation"
      aria-labelledby="couple-heading"
      className="paper-grain relative overflow-hidden bg-[radial-gradient(ellipse_at_top,_#FDF9FB_0%,_#FAF4F7_62%,_#F4E6EF_100%)] pb-20 pt-12 sm:pb-28 sm:pt-16"
    >
      <div className="mx-auto max-w-4xl px-5 sm:px-8">
        {/* 1. Opening Bismillah Blessing */}
        <ScrollReveal>
          <BismillahEmblem translation={WEDDING_DATA.bismillah.translation} />
        </ScrollReveal>

        {/* 2. Host & Guest Salutation */}
        <ScrollReveal delayMs={80} className="mt-10 text-center sm:mt-12">
          {isPersonalized && (
            <p className="mb-3 text-sm italic text-[#8A6518] sm:text-base">
              With heartfelt joy, we welcome{' '}
              <span className="font-medium not-italic text-[#4B1D42]">
                {guestName}
              </span>
            </p>
          )}
          <p className="text-xs tracking-[0.18em] text-[#6E5265] sm:text-sm">
            With the blessings of Almighty Allah
          </p>
          <p className="mx-auto mt-3 max-w-xl text-base leading-relaxed text-[#2E192B] sm:text-[17px]">
            <span className="font-medium text-[#4B1D42]">
              {WEDDING_DATA.lineage.hostLine}
            </span>{' '}
            cordially invite you on behalf of{' '}
            <span className="font-medium text-[#4B1D42]">
              {WEDDING_DATA.lineage.familyName}
            </span>{' '}
            to celebrate the joyous wedding of
          </p>
        </ScrollReveal>

        {/* 3. Botanical Watercolor Arch Monogram Framing Zain & Huzefa */}
        <ScrollReveal delayMs={140} className="mt-6 sm:mt-8">
          <div className="relative mx-auto flex max-w-[330px] items-center justify-center overflow-hidden sm:max-w-[420px]">
            {!archError ? (
              <img
                src={WEDDING_DATA.monogramArchImage}
                alt="Hand-painted watercolor Mughal floral arch of orchid roses, blush peonies, jasmine, and antique gold leaf framing Zain and Huzefa"
                referrerPolicy="no-referrer"
                onError={() => setArchError(true)}
                className="watercolor-blend watercolor-arch-feather aspect-[3/4] w-full scale-[1.06] object-contain select-none"
              />
            ) : (
              <div className="flex aspect-[3/4] w-full items-center justify-center rounded-t-full border border-[#DFC9D7] bg-[#FDF9FB]/80 p-8" />
            )}

            {/* Centered Couple Calligraphy Nestled Cleanly Inside the Arch Oval */}
            <div className="pointer-events-none absolute inset-x-[24%] bottom-[27%] top-[27%] flex flex-col items-center justify-center text-center">
              <h1
                id="couple-heading"
                className="font-script text-[2.7rem] leading-[0.95] text-[#4B1D42] sm:text-[3.65rem]"
              >
                <span className="block">{WEDDING_DATA.couple.groomFirst}</span>
                <span className="my-1 block font-script text-[1.75rem] text-[#C26B9A] sm:text-[2.2rem]">
                  &amp;
                </span>
                <span className="block">{WEDDING_DATA.couple.brideFirst}</span>
              </h1>
            </div>
          </div>

          {/* Crisp Date & City Anchor Below the Floral Arch */}
          <div className="mt-2 flex flex-col items-center text-center">
            <div
              aria-hidden="true"
              className="flex items-center gap-3 text-[#C5A059]"
            >
              <span className="h-px w-10 bg-[#C5A059]/65" />
              <span className="h-1.5 w-1.5 rotate-45 bg-[#8A6518]" />
              <span className="h-px w-10 bg-[#C5A059]/65" />
            </div>
            <p className="mt-3 text-sm font-medium tracking-[0.16em] text-[#4B1D42] tabular-nums sm:text-base">
              {WEDDING_DATA.couple.dateRange}
            </p>
            <p className="mt-1 text-xs italic tracking-[0.04em] text-[#6E5265] sm:text-sm">
              {WEDDING_DATA.couple.city}
            </p>
          </div>
        </ScrollReveal>

        {/* 4. Parental Lineage for Both Groom & Bride */}
        <ScrollReveal delayMs={180} className="mt-8 sm:mt-10">
          <div className="mx-auto grid max-w-2xl grid-cols-1 gap-6 border-y border-[#DFC9D7] py-7 text-center sm:grid-cols-2 sm:gap-0 sm:divide-x sm:divide-[#DFC9D7]">
            <div className="sm:px-8">
              <p className="font-editorial text-xl font-medium text-[#4B1D42]">
                {WEDDING_DATA.couple.groomFull}
              </p>
              <p className="mt-1.5 text-xs italic tracking-[0.04em] text-[#6E5265]">
                Son of
              </p>
              <p className="mt-1 text-sm font-medium text-[#2E192B] sm:text-[15px]">
                {WEDDING_DATA.lineage.groomParents}
              </p>
            </div>

            <div className="sm:px-8">
              <p className="font-editorial text-xl font-medium text-[#4B1D42]">
                {WEDDING_DATA.couple.brideFull}
              </p>
              <p className="mt-1.5 text-xs italic tracking-[0.04em] text-[#6E5265]">
                Daughter of
              </p>
              <p className="mt-1 text-sm font-medium text-[#2E192B] sm:text-[15px]">
                {WEDDING_DATA.lineage.brideParents}
              </p>
            </div>
          </div>
        </ScrollReveal>

        {/* 5. Live Nikah Countdown */}
        <ScrollReveal delayMs={220} className="mt-12 sm:mt-14">
          <NikahCountdown />
        </ScrollReveal>

        {/* 6. Compact Two-Day Itinerary Summary with Jump Links */}
        <ScrollReveal delayMs={260} className="mt-14 sm:mt-16">
          <div className="mx-auto max-w-3xl">
            <div className="text-center">
              <p className="text-xs tracking-[0.18em] text-[#8A6518]">
                Two Days of Celebration
              </p>
              <h2 className="mt-1.5 font-editorial text-xl font-medium text-[#4B1D42] sm:text-2xl">
                Wedding Itinerary · Ahmedabad
              </h2>
            </div>

            <nav
              aria-label="Wedding itinerary quick jump"
              className="mt-6 divide-y divide-[#DFC9D7] border-y border-[#DFC9D7]"
            >
              {WEDDING_DATA.ceremonies.map((ceremony) => (
                <a
                  key={ceremony.id}
                  href={`#${ceremony.id}`}
                  className="group flex flex-col gap-2 py-4 transition-colors hover:bg-[#F1E3EC]/45 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4B1D42] sm:flex-row sm:items-center sm:justify-between sm:px-4"
                >
                  <div className="flex items-baseline gap-3">
                    <span className="text-xs font-medium tracking-[0.14em] text-[#8A6518] tabular-nums">
                      {ceremony.chapterNumber}
                    </span>
                    <div>
                      <span className="font-editorial text-base font-medium text-[#4B1D42] group-hover:text-[#2E192B] sm:text-lg">
                        {ceremony.title}
                      </span>
                      <span
                        aria-hidden="true"
                        className="mx-2 text-[#C5A059] hidden sm:inline"
                      >
                        ·
                      </span>
                      <span className="block text-sm text-[#6E5265] sm:inline">
                        {ceremony.venue}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between gap-4 pl-7 text-xs text-[#6E5265] tabular-nums sm:justify-end sm:pl-0 sm:text-sm">
                    <span>
                      {ceremony.shortDate} · {ceremony.time}
                    </span>
                    <ArrowDown
                      className="h-3.5 w-3.5 shrink-0 text-[#C26B9A] transition-transform duration-200 group-hover:translate-y-0.5"
                      aria-hidden="true"
                    />
                  </div>
                </a>
              ))}
            </nav>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
