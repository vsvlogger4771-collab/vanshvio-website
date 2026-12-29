import { useEffect, useState, type CSSProperties } from 'react';

const LOGO_SRC = `${import.meta.env.BASE_URL}assets/aistudio/WhatsApp_Image_2026-12-27_at_7.39.18_PM_f71a380e.jpeg`;

interface LetterConfig {
  char: string;
  fromX: string;
  fromY: string;
  fromRot: string;
  delayMs: number;
}

const LETTERS: LetterConfig[] = [
  { char: 'v', fromX: '-58px', fromY: '-20px', fromRot: '-10deg', delayMs: 0 },
  { char: 'a', fromX: '-38px', fromY: '30px', fromRot: '8deg', delayMs: 105 },
  { char: 'n', fromX: '-22px', fromY: '-26px', fromRot: '-7deg', delayMs: 210 },
  { char: 's', fromX: '-8px', fromY: '28px', fromRot: '6deg', delayMs: 315 },
  { char: 'h', fromX: '10px', fromY: '-30px', fromRot: '-6deg', delayMs: 420 },
  { char: 'v', fromX: '24px', fromY: '28px', fromRot: '8deg', delayMs: 525 },
  { char: 'ı', fromX: '38px', fromY: '-24px', fromRot: '-8deg', delayMs: 630 },
  { char: 'o', fromX: '58px', fromY: '20px', fromRot: '10deg', delayMs: 735 },
];

const BRAND_DOTS = [
  { color: '#FACC15', delayMs: 1180 },
  { color: '#EC008C', delayMs: 1280 },
  { color: '#0095DA', delayMs: 1380 },
  { color: '#78C043', delayMs: 1480 },
];

type BgPhase = 'joining' | 'logo' | 'fadeout';

/**
 * Continuously loops the signature Vanshvio letter-joining intro animation
 * subtly in the website background, alternating smoothly with the exact
 * uploaded logo image using multiply blending and low opacity.
 */
export function BackgroundLogoWatermark() {
  const [reducedMotion, setReducedMotion] = useState(false);
  const [phase, setPhase] = useState<BgPhase>('joining');
  const [cycle, setCycle] = useState(0);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(media.matches);
    const onChange = (event: MediaQueryListEvent) => setReducedMotion(event.matches);
    media.addEventListener('change', onChange);
    return () => media.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    if (reducedMotion) return;

    setPhase('joining');

    const toLogoTimer = window.setTimeout(() => {
      setPhase('logo');
    }, 2600);

    const toFadeTimer = window.setTimeout(() => {
      setPhase('fadeout');
    }, 6400);

    const nextCycleTimer = window.setTimeout(() => {
      setCycle((prev) => prev + 1);
    }, 7200);

    return () => {
      window.clearTimeout(toLogoTimer);
      window.clearTimeout(toFadeTimer);
      window.clearTimeout(nextCycleTimer);
    };
  }, [cycle, reducedMotion]);

  if (reducedMotion) {
    return (
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[1] flex items-center justify-center overflow-hidden select-none mix-blend-multiply"
      >
        <img
          src={LOGO_SRC}
          alt=""
          className="w-[82vw] max-w-[660px] object-contain opacity-[0.06] sm:w-[68vw] lg:w-[52vw]"
        />
      </div>
    );
  }

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[1] flex items-center justify-center overflow-hidden select-none mix-blend-multiply"
    >
      <div
        className={`relative flex items-center justify-center transition-opacity duration-700 ease-out ${
          phase === 'fadeout' ? 'opacity-0' : 'opacity-[0.075]'
        }`}
      >
        {/* Stage 1: Letters join smoothly into the full Vanshvio wordmark */}
        <div
          key={cycle}
          className={`flex flex-col items-center px-4 transition-all duration-700 ease-out ${
            phase === 'joining' ? 'scale-100 opacity-100' : 'scale-95 opacity-0'
          }`}
        >
          <div className="flex items-end justify-center font-display text-[clamp(3.6rem,14vw,9.5rem)] font-extrabold leading-none tracking-[-0.045em] text-[#0A0A0A]">
            {LETTERS.map((item, idx) => {
              const style = {
                '--from-x': item.fromX,
                '--from-y': item.fromY,
                '--from-rot': item.fromRot,
                animationDelay: `${item.delayMs}ms`,
              } as CSSProperties;

              if (item.char === 'ı') {
                return (
                  <span key={`${item.char}-${idx}`} className="relative inline-block">
                    <span
                      style={style}
                      className="animate-letter-join inline-block will-change-transform"
                    >
                      ı
                    </span>
                    <span
                      style={{ animationDelay: '1040ms' }}
                      className="animate-dot-drop absolute -top-[0.04em] left-1/2 h-[0.22em] w-[0.22em] -translate-x-1/2 rounded-full bg-[#EC008C]"
                    />
                  </span>
                );
              }

              return (
                <span
                  key={`${item.char}-${idx}`}
                  style={style}
                  className="animate-letter-join inline-block will-change-transform"
                >
                  {item.char}
                </span>
              );
            })}
          </div>

          <p
            style={{ animationDelay: '980ms' }}
            className="animate-sub-reveal mt-3 text-center font-display text-base font-bold tracking-wide text-[#0B1530] sm:text-xl lg:text-2xl"
          >
            Digital <span className="text-[#EC008C]">Marketing</span> &amp; Digital{' '}
            <span className="text-[#0095DA]">Solutions</span>
          </p>

          <div className="mt-4 flex items-center gap-3">
            <span
              style={{ animationDelay: '1120ms' }}
              className="animate-sub-reveal h-0.5 w-12 bg-slate-800 sm:w-20"
            />
            {BRAND_DOTS.map((dot) => (
              <span
                key={dot.color}
                style={{
                  backgroundColor: dot.color,
                  animationDelay: `${dot.delayMs}ms`,
                }}
                className="animate-brand-dot h-3 w-3 rounded-full sm:h-4 sm:w-4"
              />
            ))}
            <span
              style={{ animationDelay: '1120ms' }}
              className="animate-sub-reveal h-0.5 w-12 bg-slate-800 sm:w-20"
            />
          </div>
        </div>

        {/* Stage 2: Exact uploaded original logo holds softly before repeating */}
        <div
          className={`absolute inset-0 flex items-center justify-center transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
            phase === 'logo' ? 'scale-100 opacity-100' : 'scale-95 opacity-0'
          }`}
        >
          <img
            src={LOGO_SRC}
            alt=""
            className="w-[82vw] max-w-[660px] object-contain sm:w-[68vw] lg:w-[52vw]"
          />
        </div>
      </div>
    </div>
  );
}
