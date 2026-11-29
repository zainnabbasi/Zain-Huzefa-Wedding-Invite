import { Mail } from 'lucide-react';
import { WEDDING_DATA } from '../data/invitation';

interface TopNavProps {
  onReplayEnvelope: () => void;
}

export function TopNav({ onReplayEnvelope }: TopNavProps) {
  return (
    <header className="sticky top-0 z-20 border-b border-[#DFC9D7]/70 bg-[#FAF4F7]/90 backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-5xl items-center justify-between gap-8 px-5 sm:px-8">
        {/* Zone 1: Single-line Wordmark */}
        <a
          href="#invitation"
          className="font-script text-[1.75rem] leading-none text-[#4B1D42] transition-opacity hover:opacity-80 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4B1D42]"
        >
          {WEDDING_DATA.couple.groomFirst} &amp; {WEDDING_DATA.couple.brideFirst}
        </a>

        {/* Zone 2: Clean single-line ceremony jump links */}
        <nav
          aria-label="Ceremony chapters"
          className="hidden md:flex items-center gap-7 text-sm text-[#6E5265]"
        >
          <a
            href="#nikah"
            className="border-b border-transparent py-1 transition-colors hover:border-[#C26B9A] hover:text-[#4B1D42] whitespace-nowrap shrink-0"
          >
            Nikah
          </a>
          <a
            href="#baraat"
            className="border-b border-transparent py-1 transition-colors hover:border-[#C26B9A] hover:text-[#4B1D42] whitespace-nowrap shrink-0"
          >
            Jashn-e-Baraat
          </a>
          <a
            href="#walima"
            className="border-b border-transparent py-1 transition-colors hover:border-[#C26B9A] hover:text-[#4B1D42] whitespace-nowrap shrink-0"
          >
            Dawat-e-Walima
          </a>
          <a
            href="#tribute"
            className="border-b border-transparent py-1 transition-colors hover:border-[#C26B9A] hover:text-[#4B1D42] whitespace-nowrap shrink-0"
          >
            In Memory
          </a>
        </nav>

        {/* Zone 3: Single subtle keepsake envelope replay action */}
        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={onReplayEnvelope}
            className="inline-flex min-h-[36px] items-center gap-1.5 rounded-[4px] border border-[#DFC9D7] bg-[#FDF9FB] px-3.5 py-1.5 text-xs font-medium text-[#4B1D42] transition-colors hover:border-[#C26B9A] hover:bg-[#F1E3EC]/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4B1D42] whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Mail className="h-3.5 w-3.5 text-[#8A6518]" aria-hidden="true" />
            <span>View Seal</span>
          </button>
        </div>
      </div>
    </header>
  );
}
