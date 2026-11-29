import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { CeremonyChapter } from './components/CeremonyChapter';
import { EnvelopeGate } from './components/EnvelopeGate';
import { MemorialFooter } from './components/MemorialFooter';
import { MonogramHero } from './components/MonogramHero';
import { PetalCanvas, type PetalCanvasHandle } from './components/PetalCanvas';
import { TopNav } from './components/TopNav';
import { WEDDING_DATA } from './data/invitation';
import { parseGuestName, shouldAutoOpen } from './utils/invitationLogic';

export default function App() {
  const petalCanvasRef = useRef<PetalCanvasHandle | null>(null);

  const initialSearch =
    typeof window !== 'undefined' ? window.location.search : '';

  const guestName = useMemo(
    () => parseGuestName(initialSearch),
    [initialSearch],
  );

  const [isEnvelopeOpened, setIsEnvelopeOpened] = useState<boolean>(() =>
    shouldAutoOpen(initialSearch),
  );

  // Lock page scroll while the wax-sealed envelope gate is active
  useEffect(() => {
    if (!isEnvelopeOpened) {
      const previousOverflow = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
      return () => {
        document.body.style.overflow = previousOverflow;
      };
    }
    document.body.style.overflow = '';
    return undefined;
  }, [isEnvelopeOpened]);

  const handleTriggerBurst = useCallback((x: number, y: number) => {
    petalCanvasRef.current?.triggerBurst(x, y);
  }, []);

  const handleEnvelopeOpened = useCallback(() => {
    setIsEnvelopeOpened(true);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const handleReplayEnvelope = useCallback(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    setIsEnvelopeOpened(false);
  }, []);

  return (
    <div
      data-invitation-state={isEnvelopeOpened ? 'opened' : 'sealed'}
      className="relative min-h-screen bg-[#FAF4F7] text-[#2E192B]"
    >
      {/* Ambient blush, orchid, ivory & gold falling petals canvas */}
      <PetalCanvas ref={petalCanvasRef} />

      {/* Theatrical Wax-Seal Envelope Gate */}
      {!isEnvelopeOpened && (
        <EnvelopeGate
          guestName={guestName}
          onOpened={handleEnvelopeOpened}
          onBurst={handleTriggerBurst}
        />
      )}

      {/* Main Wedding Invitation Content */}
      <div
        aria-hidden={!isEnvelopeOpened}
        className={`transition-opacity duration-700 ${
          isEnvelopeOpened
            ? 'opacity-100'
            : 'pointer-events-none select-none opacity-0'
        }`}
      >
        <TopNav onReplayEnvelope={handleReplayEnvelope} />

        <main>
          <MonogramHero guestName={guestName} />

          {WEDDING_DATA.ceremonies.map((ceremony, index) => (
            <CeremonyChapter
              key={ceremony.id}
              ceremony={ceremony}
              reversed={index % 2 === 1}
            />
          ))}
        </main>

        <MemorialFooter />
      </div>
    </div>
  );
}
