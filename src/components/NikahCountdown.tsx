import { useEffect, useState } from 'react';
import { WEDDING_DATA } from '../data/invitation';
import { computeCountdown, padTwo } from '../utils/invitationLogic';

export function NikahCountdown() {
  const [nowMs, setNowMs] = useState(() => Date.now());

  useEffect(() => {
    const intervalId = window.setInterval(() => {
      setNowMs(Date.now());
    }, 1000);
    return () => window.clearInterval(intervalId);
  }, []);

  const state = computeCountdown(WEDDING_DATA.nikahTargetIso, nowMs);

  const units = [
    { label: 'Days', value: String(state.days) },
    { label: 'Hours', value: padTwo(state.hours) },
    { label: 'Minutes', value: padTwo(state.minutes) },
    { label: 'Seconds', value: padTwo(state.seconds) },
  ];

  return (
    <div
      aria-label="Countdown to the Nikah Ceremony"
      className="mx-auto w-full max-w-xl"
    >
      <div className="text-center">
        <p className="text-xs tracking-[0.18em] text-[#8A6518]">
          Countdown to the Nikah
        </p>
        <p className="mt-1 text-sm text-[#6E5265] tabular-nums">
          Friday, 15 January 2027 · 10:00 AM IST
        </p>
      </div>

      {state.isCompleted ? (
        <div className="mt-6 border-y border-[#DFC9D7] py-6 text-center">
          <p className="font-script text-4xl text-[#4B1D42]">
            {state.isCelebrationWindow
              ? 'The Celebrations Have Begun'
              : 'May Allah Bless Their Union'}
          </p>
          <p className="mt-2 text-sm text-[#6E5265]">
            {state.isCelebrationWindow
              ? 'We look forward to welcoming you in Ahmedabad.'
              : 'With gratitude for your prayers and warm wishes.'}
          </p>
        </div>
      ) : (
        <div
          data-testid="countdown-grid"
          className="mt-6 grid grid-cols-4 divide-x divide-[#DFC9D7] border-y border-[#DFC9D7] py-5"
        >
          {units.map((unit) => (
            <div key={unit.label} className="flex flex-col items-center px-2">
              <span className="font-editorial text-2xl font-medium tracking-tight text-[#4B1D42] tabular-nums sm:text-4xl">
                {unit.value}
              </span>
              <span className="mt-1.5 text-[11px] tracking-[0.14em] text-[#6E5265] sm:text-xs">
                {unit.label}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
