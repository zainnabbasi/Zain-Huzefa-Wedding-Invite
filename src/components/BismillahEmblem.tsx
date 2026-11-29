interface BismillahEmblemProps {
  translation?: string;
  compact?: boolean;
}

export function BismillahEmblem({
  translation,
  compact = false,
}: BismillahEmblemProps) {
  return (
    <div className="flex flex-col items-center text-center">
      {/* Ornamental antique gold Bismillah cartouche with traveling light shimmer */}
      <div
        className={`bismillah-shimmer inline-flex flex-col items-center justify-center rounded-sm px-4 ${
          compact ? 'py-1' : 'py-2'
        }`}
      >
        <svg
          aria-hidden="true"
          viewBox="0 0 280 24"
          className={`${compact ? 'w-32' : 'w-44 sm:w-52'} h-auto text-[#C5A059]`}
          fill="none"
        >
          <path
            d="M12 12H106M174 12H268"
            stroke="currentColor"
            strokeWidth="0.9"
            strokeOpacity="0.65"
          />
          <path
            d="M124 12L140 4L156 12L140 20L124 12Z"
            stroke="currentColor"
            strokeWidth="1"
            fill="rgba(197,160,89,0.14)"
          />
          <circle cx="140" cy="12" r="2.2" fill="#8A6518" />
          <circle cx="114" cy="12" r="1.4" fill="currentColor" />
          <circle cx="166" cy="12" r="1.4" fill="currentColor" />
        </svg>

        <p
          lang="ar"
          dir="rtl"
          className={`mt-1.5 leading-relaxed tracking-normal text-[#8A6518] ${
            compact
              ? 'text-lg sm:text-xl'
              : 'text-2xl sm:text-[1.85rem]'
          }`}
          style={{
            fontFamily: '"Amiri", "Scheherazade New", "Traditional Arabic", Georgia, serif',
            fontWeight: 700,
          }}
        >
          بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيْمِ
        </p>

        <svg
          aria-hidden="true"
          viewBox="0 0 200 12"
          className={`${compact ? 'w-24' : 'w-32'} mt-1 h-auto text-[#C5A059]`}
          fill="none"
        >
          <path
            d="M8 6C44 6 66 2 100 6C134 10 156 6 192 6"
            stroke="currentColor"
            strokeWidth="0.9"
            strokeOpacity="0.6"
          />
        </svg>
      </div>

      {translation && (
        <p className="mt-2 max-w-md text-xs italic tracking-[0.02em] text-[#6E5265] sm:text-sm">
          {translation}
        </p>
      )}
    </div>
  );
}
