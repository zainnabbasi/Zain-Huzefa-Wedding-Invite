import { useState } from 'react';
import { ArrowUpRight, MapPin } from 'lucide-react';
import type { Ceremony } from '../data/invitation';
import { ScrollReveal } from './ScrollReveal';

interface CeremonyChapterProps {
  ceremony: Ceremony;
  reversed?: boolean;
}

export function CeremonyChapter({
  ceremony,
  reversed = false,
}: CeremonyChapterProps) {
  const [imageError, setImageError] = useState(false);

  return (
    <section
      id={ceremony.id}
      aria-labelledby={`${ceremony.id}-heading`}
      className={`scroll-mt-16 py-16 sm:py-24 ${ceremony.washClass}`}
    >
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        <ScrollReveal>
          <div
            className={`grid grid-cols-1 items-center md:grid-cols-12 md:gap-10 lg:gap-12`}
          >
            {/* Watercolor Artwork Frame */}
            <div
              className={`md:col-span-7 ${
                reversed ? 'md:order-2' : 'md:order-1'
              }`}
            >
              <figure className="relative mx-auto w-full">
                {!imageError ? (
                  <div className="relative overflow-hidden">
                    <img
                      src={ceremony.watercolorImage}
                      alt={ceremony.imageAlt}
                      referrerPolicy="no-referrer"
                      loading="lazy"
                      onError={() => setImageError(true)}
                      className="watercolor-blend watercolor-feather aspect-[4/3] w-full scale-[1.03] object-cover"
                    />
                  </div>
                ) : (
                  <div className="flex aspect-[4/3] w-full flex-col items-center justify-center rounded-[6px] border border-[#DFC9D7] bg-gradient-to-br from-[#F7EBF2] via-[#FDF9FB] to-[#EBD5E3] p-8 text-center">
                    <span className="font-script text-4xl text-[#4B1D42]">
                      {ceremony.title}
                    </span>
                    <span className="mt-2 text-xs tracking-[0.14em] text-[#6E5265]">
                      {ceremony.venue}
                    </span>
                  </div>
                )}
              </figure>
            </div>

            {/* Frosted Pearl Details Card — overlaps gently on mobile, sits aligned side-by-side on desktop */}
            <div
              className={`relative z-10 -mt-10 px-2 sm:px-4 md:col-span-5 md:mt-0 md:px-0 ${
                reversed ? 'md:order-1' : 'md:order-2'
              }`}
            >
              <div className="rounded-[6px] border border-[#DFC9D7]/90 bg-[#FDF9FB]/88 p-6 shadow-[0_18px_40px_-24px_rgba(75,29,66,0.28)] backdrop-blur-md sm:p-8">
                {/* Zero-pill editorial chapter kicker */}
                <p className="text-xs tracking-[0.16em] text-[#8A6518] tabular-nums">
                  {ceremony.chapterNumber}
                  <span aria-hidden="true" className="mx-2 text-[#C5A059]">
                    ·
                  </span>
                  {ceremony.accentLabel}
                </p>

                <h2
                  id={`${ceremony.id}-heading`}
                  className="mt-2 font-script text-[2.65rem] leading-[1.08] text-[#4B1D42] [text-wrap:balance] sm:text-5xl"
                >
                  {ceremony.title}
                </h2>

                <p className="mt-2 text-sm italic leading-relaxed text-[#6E5265]">
                  {ceremony.blessingLine}
                </p>

                <div
                  aria-hidden="true"
                  className="my-5 h-px w-full bg-[#DFC9D7]"
                />

                {/* Clean structured schedule & venue details */}
                <dl className="space-y-4 text-[15px] leading-relaxed text-[#2E192B]">
                  <div>
                    <dt className="text-xs tracking-[0.14em] text-[#6E5265]">
                      Date &amp; Time
                    </dt>
                    <dd className="mt-1 font-medium text-[#2E192B] tabular-nums">
                      {ceremony.date}
                    </dd>
                    <dd className="mt-0.5 text-[#4B1D42] tabular-nums">
                      {ceremony.time}
                      {ceremony.timingNote && (
                        <span className="block text-xs italic text-[#6E5265]">
                          {ceremony.timingNote}
                        </span>
                      )}
                    </dd>
                  </div>

                  <div>
                    <dt className="text-xs tracking-[0.14em] text-[#6E5265]">
                      Venue
                    </dt>
                    <dd className="mt-1 font-medium text-[#2E192B]">
                      {ceremony.venue}
                    </dd>
                    <dd className="mt-0.5 text-sm text-[#6E5265]">
                      {ceremony.address}
                    </dd>
                  </div>
                </dl>

                {/* Primary Google Maps Directions Action (44px+ touch target, single-line) */}
                <div className="mt-7">
                  <a
                    href={ceremony.mapUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Get Google Maps directions to ${ceremony.venue} for ${ceremony.title}`}
                    className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-[4px] bg-[#4B1D42] px-6 py-3 text-sm font-medium tracking-[0.04em] text-[#FDF9FB] transition-colors duration-200 hover:bg-[#3A1533] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4B1D42] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FDF9FB] sm:w-auto whitespace-nowrap shrink-0"
                  >
                    <MapPin className="h-4 w-4 shrink-0 text-[#E6C88B]" aria-hidden="true" />
                    <span>Get Directions</span>
                    <ArrowUpRight className="h-4 w-4 shrink-0 opacity-80" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
