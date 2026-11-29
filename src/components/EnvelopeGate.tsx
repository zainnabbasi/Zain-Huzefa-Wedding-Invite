import { useEffect, useRef, useState } from 'react';
import { WEDDING_DATA } from '../data/invitation';
import { BismillahEmblem } from './BismillahEmblem';

interface EnvelopeGateProps {
  guestName: string;
  onOpened: () => void;
  onBurst: (x: number, y: number) => void;
}

type EnvelopeStage = 'closed' | 'seal-broken' | 'flap-open' | 'letter-risen' | 'fading';

export function EnvelopeGate({
  guestName,
  onOpened,
  onBurst,
}: EnvelopeGateProps) {
  const [stage, setStage] = useState<EnvelopeStage>('closed');
  const sealRef = useRef<HTMLDivElement | null>(null);
  const timersRef = useRef<number[]>([]);

  useEffect(() => {
    return () => {
      for (const id of timersRef.current) {
        window.clearTimeout(id);
      }
    };
  }, []);

  const handleOpen = () => {
    if (stage !== 'closed') return;

    const sealRect = sealRef.current?.getBoundingClientRect();
    const burstX = sealRect
      ? sealRect.left + sealRect.width / 2
      : window.innerWidth / 2;
    const burstY = sealRect
      ? sealRect.top + sealRect.height / 2
      : window.innerHeight / 2;

    onBurst(burstX, burstY);

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;

    if (prefersReducedMotion) {
      setStage('fading');
      const id = window.setTimeout(onOpened, 120);
      timersRef.current.push(id);
      return;
    }

    setStage('seal-broken');

    timersRef.current.push(
      window.setTimeout(() => setStage('flap-open'), 180),
      window.setTimeout(() => setStage('letter-risen'), 640),
      window.setTimeout(() => setStage('fading'), 1420),
      window.setTimeout(() => onOpened(), 2020),
    );
  };

  const isSealBroken = stage !== 'closed';
  const isFlapOpen =
    stage === 'flap-open' || stage === 'letter-risen' || stage === 'fading';
  const isLetterRisen = stage === 'letter-risen' || stage === 'fading';
  const isFading = stage === 'fading';

  return (
    <div
      data-testid="envelope-gate"
      data-stage={stage}
      className={`fixed inset-0 z-30 flex flex-col items-center justify-center overflow-hidden bg-[radial-gradient(ellipse_at_top,_#FBF6F9_0%,_#F3E4EE_58%,_#EAD4E3_100%)] px-6 py-10 transition-all duration-700 ease-out ${
        isFading
          ? 'pointer-events-none scale-[1.03] opacity-0'
          : 'opacity-100'
      }`}
    >
      {/* Subtle botanical vignette hairlines */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-4 border border-[#DFC9D7]/70 sm:inset-8"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-6 border border-[#C5A059]/25 sm:inset-10"
      />

      {/* Invitation Header */}
      <div
        className={`relative z-10 mb-8 flex max-w-lg flex-col items-center text-center transition-all duration-500 sm:mb-10 ${
          isLetterRisen ? '-translate-y-3 opacity-80' : 'opacity-100'
        }`}
      >
        <p className="text-xs tracking-[0.2em] text-[#6E5265] sm:text-sm">
          You have received an invitation
        </p>

        <h1 className="mt-3 font-editorial text-2xl font-medium leading-snug text-[#4B1D42] [text-wrap:balance] sm:text-3xl">
          {guestName}
        </h1>

        <div
          aria-hidden="true"
          className="mt-4 flex items-center gap-3 text-[#C5A059]"
        >
          <span className="h-px w-10 bg-[#C5A059]/60" />
          <span className="h-1.5 w-1.5 rotate-45 bg-[#C5A059]" />
          <span className="h-px w-10 bg-[#C5A059]/60" />
        </div>
      </div>

      {/* Interactive Wax-Sealed Envelope */}
      <div className="envelope-scene relative z-10 w-full max-w-[340px] sm:max-w-[430px]">
        <button
          type="button"
          onClick={handleOpen}
          disabled={stage !== 'closed'}
          aria-label={`Open wedding invitation for ${guestName}`}
          className="group relative block w-full cursor-pointer text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4B1D42] focus-visible:ring-offset-4 focus-visible:ring-offset-[#F3E4EE]"
        >
          {/* Envelope outer container (4:2.75 luxury stationery ratio) */}
          <div
            className={`relative aspect-[16/11] w-full ${
              stage === 'closed' ? 'envelope-float' : ''
            }`}
          >
            {/* Soft elevation shadow beneath envelope */}
            <div
              aria-hidden="true"
              className="absolute -inset-x-3 -bottom-5 h-10 rounded-full bg-[#4B1D42]/16 blur-xl transition-transform duration-500 group-hover:scale-105"
            />

            {/* Envelope Back Wall (Deep Sage-Plum Interior Frame) */}
            <div className="absolute inset-0 rounded-[4px] border border-[#DFC9D7] bg-gradient-to-b from-[#E6D4E0] to-[#F3E6EE] shadow-[0_20px_50px_-18px_rgba(75,29,66,0.32)]" />

            {/* Inner Botanical Liner visible inside open pocket */}
            <div
              aria-hidden="true"
              className="absolute inset-1.5 overflow-hidden rounded-[2px] bg-[#FAF1F6]"
            >
              <svg
                viewBox="0 0 400 260"
                className="h-full w-full opacity-55"
                fill="none"
              >
                <defs>
                  <pattern
                    id="floral-liner"
                    x="0"
                    y="0"
                    width="64"
                    height="64"
                    patternUnits="userSpaceOnUse"
                  >
                    <circle cx="32" cy="32" r="10" fill="#F1D4E3" />
                    <circle cx="32" cy="32" r="4.5" fill="#C26B9A" fillOpacity="0.4" />
                    <path
                      d="M32 14C36 20 36 24 32 28C28 24 28 20 32 14Z"
                      fill="#DFC9D7"
                    />
                    <path
                      d="M32 50C36 44 36 40 32 36C28 40 28 44 32 50Z"
                      fill="#DFC9D7"
                    />
                    <path
                      d="M14 32C20 28 24 28 28 32C24 36 20 36 14 32Z"
                      fill="#E8C9D8"
                    />
                    <path
                      d="M50 32C44 28 40 28 36 32C40 36 44 36 50 32Z"
                      fill="#E8C9D8"
                    />
                    <circle cx="8" cy="8" r="1.5" fill="#C5A059" fillOpacity="0.55" />
                    <circle cx="56" cy="56" r="1.5" fill="#C5A059" fillOpacity="0.55" />
                  </pattern>
                </defs>
                <rect width="400" height="260" fill="url(#floral-liner)" />
              </svg>
            </div>

            {/* Inner Keepsake Invitation Card (glides up when opened) */}
            <div
              className={`keepsake-letter absolute inset-x-4 bottom-3 top-4 z-10 flex flex-col items-center justify-center rounded-[3px] border border-[#DFC9D7] bg-[#FDF9FB] px-5 py-4 text-center shadow-[0_10px_30px_-10px_rgba(75,29,66,0.22)] ${
                isLetterRisen
                  ? '-translate-y-[66%] scale-[1.03] opacity-100 shadow-[0_24px_50px_-14px_rgba(75,29,66,0.34)]'
                  : isFlapOpen
                    ? '-translate-y-[14%] opacity-100'
                    : 'translate-y-0 opacity-95'
              }`}
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-2 border border-[#C5A059]/35"
              />
              <BismillahEmblem compact />
              <p className="mt-1 font-script text-4xl leading-none text-[#4B1D42] sm:text-5xl">
                {WEDDING_DATA.couple.groomFirst} &amp; {WEDDING_DATA.couple.brideFirst}
              </p>
              <p className="mt-2 text-[11px] tracking-[0.18em] text-[#6E5265] tabular-nums sm:text-xs">
                {WEDDING_DATA.couple.dateRange}
              </p>
            </div>

            {/* Envelope Front Pocket (Left, Right & Bottom Folds) */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-20 overflow-hidden rounded-[4px]"
            >
              <svg
                viewBox="0 0 400 275"
                preserveAspectRatio="none"
                className="h-full w-full"
              >
                {/* Left fold */}
                <polygon
                  points="0,0 202,146 0,275"
                  fill="#FBF5F8"
                  stroke="#E1CDDA"
                  strokeWidth="1"
                />
                {/* Right fold */}
                <polygon
                  points="400,0 198,146 400,275"
                  fill="#F8EFF4"
                  stroke="#E1CDDA"
                  strokeWidth="1"
                />
                {/* Bottom overlapping fold */}
                <polygon
                  points="0,275 186,134 214,134 400,275"
                  fill="#FDF9FB"
                  stroke="#DFC9D7"
                  strokeWidth="1.2"
                />
                {/* Subtle gold hairline stitch accent along bottom fold */}
                <polyline
                  points="14,270 190,141 210,141 386,270"
                  fill="none"
                  stroke="#C5A059"
                  strokeWidth="0.7"
                  strokeOpacity="0.45"
                />
              </svg>
            </div>

            {/* Top Triangular Flap (rotates open in 3D) */}
            <div
              aria-hidden="true"
              className={`envelope-flap pointer-events-none absolute inset-x-0 top-0 h-[58%] ${
                isFlapOpen ? 'is-open z-[5]' : 'z-30'
              }`}
            >
              {/* Exterior cream-plum flap face */}
              <div className="envelope-flap-face absolute inset-0">
                <svg
                  viewBox="0 0 400 160"
                  preserveAspectRatio="none"
                  className="h-full w-full drop-shadow-[0_6px_12px_rgba(75,29,66,0.12)]"
                >
                  <path
                    d="M0,0 L400,0 L214,148 Q200,158 186,148 Z"
                    fill="#F7ECF2"
                    stroke="#DFC9D7"
                    strokeWidth="1.2"
                  />
                  <path
                    d="M16,6 L384,6 L211,138 Q200,146 189,138 Z"
                    fill="none"
                    stroke="#C5A059"
                    strokeWidth="0.75"
                    strokeOpacity="0.45"
                  />
                </svg>
              </div>

              {/* Interior floral-lined flap face revealed when opened */}
              <div className="envelope-flap-back absolute inset-0">
                <svg
                  viewBox="0 0 400 160"
                  preserveAspectRatio="none"
                  className="h-full w-full"
                >
                  <defs>
                    <pattern
                      id="flap-liner"
                      x="0"
                      y="0"
                      width="48"
                      height="48"
                      patternUnits="userSpaceOnUse"
                    >
                      <rect width="48" height="48" fill="#F2DFEA" />
                      <circle cx="24" cy="24" r="9" fill="#E6BED5" />
                      <circle cx="24" cy="24" r="3.5" fill="#C26B9A" fillOpacity="0.55" />
                      <circle cx="8" cy="10" r="2" fill="#C5A059" fillOpacity="0.5" />
                      <circle cx="40" cy="38" r="2" fill="#C5A059" fillOpacity="0.5" />
                    </pattern>
                  </defs>
                  <path
                    d="M0,0 L400,0 L214,148 Q200,158 186,148 Z"
                    fill="url(#flap-liner)"
                    stroke="#DFC9D7"
                    strokeWidth="1.2"
                  />
                </svg>
              </div>
            </div>

            {/* Sculpted Deep Plum & Antique Gold Wax Seal ("ZH") */}
            <div
              ref={sealRef}
              aria-hidden="true"
              className={`wax-seal-btn pointer-events-none absolute left-1/2 top-[53%] z-40 -translate-x-1/2 -translate-y-1/2 ${
                isSealBroken
                  ? 'is-broken'
                  : 'group-hover:scale-105 group-active:scale-95'
              }`}
            >
              <div className="relative flex h-[74px] w-[74px] items-center justify-center rounded-full bg-[radial-gradient(circle_at_32%_28%,_#7B3468_0%,_#4B1D42_58%,_#2E1028_100%)] shadow-[0_10px_24px_rgba(46,25,43,0.42),inset_0_2px_4px_rgba(255,235,245,0.28),inset_0_-3px_6px_rgba(25,8,20,0.5)] ring-2 ring-[#C5A059]/65 sm:h-[84px] sm:w-[84px]">
                {/* Inner wax ridge */}
                <div className="flex h-[58px] w-[58px] items-center justify-center rounded-full border border-[#E6C88B]/55 bg-[radial-gradient(circle_at_35%_30%,_#692A58_0%,_#4B1D42_72%)] shadow-[inset_0_2px_5px_rgba(0,0,0,0.35)] sm:h-[66px] sm:w-[66px]">
                  <span className="pr-1.5 pt-0.5 font-script text-[1.7rem] leading-none text-[#F3DCA7] drop-shadow-[0_1px_1px_rgba(0,0,0,0.45)] sm:text-[1.95rem]">
                    {WEDDING_DATA.couple.monogram}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </button>

        {/* Quiet call-to-action cue underneath envelope */}
        <div
          className={`mt-8 flex flex-col items-center text-center transition-opacity duration-300 ${
            stage === 'closed' ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <p className="text-sm font-medium tracking-[0.06em] text-[#4B1D42]">
            Tap the wax seal to open
          </p>
          <p className="mt-1.5 text-xs italic text-[#6E5265]">
            Hosted by {WEDDING_DATA.lineage.familyName} · {WEDDING_DATA.couple.city}
          </p>
        </div>
      </div>
    </div>
  );
}
