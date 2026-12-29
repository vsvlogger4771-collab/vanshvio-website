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
  { char: 'v', fromX: '-52px', fromY: '-16px', fromRot: '-10deg', delayMs: 80 },
  { char: 'a', fromX: '-34px', fromY: '28px', fromRot: '8deg', delayMs: 170 },
  { char: 'n', fromX: '-20px', fromY: '-24px', fromRot: '-7deg', delayMs: 260 },
  { char: 's', fromX: '-8px', fromY: '26px', fromRot: '6deg', delayMs: 350 },
  { char: 'h', fromX: '10px', fromY: '-28px', fromRot: '-6deg', delayMs: 440 },
  { char: 'v', fromX: '24px', fromY: '26px', fromRot: '8deg', delayMs: 530 },
  { char: 'ı', fromX: '36px', fromY: '-22px', fromRot: '-8deg', delayMs: 620 },
  { char: 'o', fromX: '54px', fromY: '18px', fromRot: '10deg', delayMs: 710 },
];

const BRAND_DOTS = [
  { color: '#FACC15', delayMs: 1080 },
  { color: '#EC008C', delayMs: 1170 },
  { color: '#0095DA', delayMs: 1260 },
  { color: '#78C043', delayMs: 1350 },
];

type SplashPhase = 'joining' | 'logo' | 'exiting' | 'done';

export function LogoIntroSplash() {
  const [phase, setPhase] = useState<SplashPhase>(() => {
    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return 'done';
    }
    return 'joining';
  });

  const isDone = phase === 'done';

  useEffect(() => {
    if (isDone) return;

    const toLogoTimer = window.setTimeout(() => {
      setPhase('logo');
    }, 2250);

    const toExitTimer = window.setTimeout(() => {
      setPhase('exiting');
    }, 3350);

    const toDoneTimer = window.setTimeout(() => {
      setPhase('done');
    }, 3950);

    return () => {
      window.clearTimeout(toLogoTimer);
      window.clearTimeout(toExitTimer);
      window.clearTimeout(toDoneTimer);
    };
  }, [isDone]);

  if (phase === 'done') return null;

  return (
    <div
      role="status"
      aria-live="polite"
      aria-label="Loading Vanshvio"
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-white transition-all duration-600 ease-[cubic-bezier(0.16,1,0.3,1)] ${
        phase === 'exiting'
          ? 'pointer-events-none scale-[1.03] opacity-0'
          : 'opacity-100'
      }`}
    >
      {/* Subtle light blue & violet atmospheric wash */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute h-[420px] w-[420px] rounded-full bg-gradient-to-tr from-[#2563EB]/10 via-[#EC008C]/8 to-[#6D28D9]/10 blur-3xl"
      />

      <div className="relative flex flex-col items-center justify-center px-6">
        {/* Stage 1: Smooth letter-by-letter joining word animation */}
        <div
          className={`flex flex-col items-center transition-all duration-500 ease-out ${
            phase === 'logo' || phase === 'exiting'
              ? 'pointer-events-none scale-95 opacity-0'
              : 'scale-100 opacity-100'
          }`}
          aria-hidden={phase !== 'joining'}
        >
          <div className="flex items-end justify-center font-display text-[clamp(3.1rem,11vw,5.75rem)] font-extrabold leading-none tracking-[-0.045em] text-[#0A0A0A]">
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
                      style={{ animationDelay: '960ms' }}
                      aria-hidden="true"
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
            style={{ animationDelay: '900ms' }}
            className="animate-sub-reveal mt-4 text-center font-display text-sm font-extrabold uppercase tracking-[0.26em] sm:text-lg"
          >
            <span className="bg-gradient-to-r from-[#1D4ED8] via-[#EC008C] via-55% to-[#7C3AED] bg-clip-text text-transparent">
              YOUR TECH PARTNER
            </span>
          </p>

          <div className="mt-3.5 flex items-center gap-2.5" aria-hidden="true">
            <span
              style={{ animationDelay: '1040ms' }}
              className="animate-sub-reveal h-px w-10 bg-slate-800/70 sm:w-14"
            />
            {BRAND_DOTS.map((dot) => (
              <span
                key={dot.color}
                style={{
                  backgroundColor: dot.color,
                  animationDelay: `${dot.delayMs}ms`,
                }}
                className="animate-brand-dot h-2.5 w-2.5 rounded-full"
              />
            ))}
            <span
              style={{ animationDelay: '1040ms' }}
              className="animate-sub-reveal h-px w-10 bg-slate-800/70 sm:w-14"
            />
          </div>
        </div>

        {/* Stage 2: Smooth snap into the exact uploaded original logo */}
        <div
          className={`absolute inset-0 flex items-center justify-center transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
            phase === 'logo' || phase === 'exiting'
              ? 'scale-100 opacity-100'
              : 'pointer-events-none scale-95 opacity-0'
          }`}
        >
          <img
            src={LOGO_SRC}
            alt="Vanshvio — Digital Marketing & Digital Solutions"
            className="h-56 w-56 object-contain sm:h-72 sm:w-72"
            decoding="async"
          />
        </div>
      </div>

      {/* Subtle Skip affordance */}
      <button
        type="button"
        onClick={() => setPhase('done')}
        className="absolute bottom-8 text-xs font-medium text-slate-400 transition-colors hover:text-[#0B1530] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] rounded px-3 py-1.5"
      >
        Skip intro
      </button>
    </div>
  );
}
