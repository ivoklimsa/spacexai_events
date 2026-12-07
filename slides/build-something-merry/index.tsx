import { useEffect, useState, type CSSProperties, type ReactNode } from 'react';
import {
  type DesignSystem,
  type Page,
  type SlideMeta,
  type SlideTransition,
  useSlidePageNumber,
} from '@open-slide/core';
import cursorGothicBold from './assets/CursorGothic-Bold.ttf';
import cursorGothicRegular from './assets/CursorGothic-Regular.ttf';
import chinLiQr from './assets/chin-li-qr.svg';
import chinXQr from './assets/chin-x-qr.svg';
import dejanLiQr from './assets/dejan-li-qr.svg';
import dejanXQr from './assets/dejan-x-qr.svg';
import ivoLiQr from './assets/ivo-li-qr.svg';
import ivoXQr from './assets/ivo-x-qr.svg';
import katkaLiQr from './assets/katka-li-qr.svg';
import kornelLiQr from './assets/kornel-li-qr.svg';
import kornelXQr from './assets/kornel-x-qr.svg';
import marianaLiQr from './assets/mariana-li-qr.svg';
import logoBetterstack from './assets/logo-betterstack.svg';
import logoIpfabric from './assets/logo-ipfabric.svg';
import logoMergit from './assets/logo-mergit.svg';
import logoSpacexai from './assets/logo-spacexai.png';
import photoChin from './assets/photo-chin.jpg';
import photoDejan from './assets/photo-dejan.jpg';
import photoIvo from './assets/photo-ivo.jpg';
import photoKatka from './assets/photo-katka.jpg';
import photoKornel from './assets/photo-kornel.jpg';
import photoMariana from './assets/photo-mariana.jpg';
import photoPavel from './assets/photo-pavel.jpg';
import photoPetr from './assets/photo-petr.jpg';

export const design: DesignSystem = {
  palette: { bg: '#14120b', text: '#edecec', accent: '#f54e00' },
  fonts: {
    display:
      '"Cursor Gothic", "Helvetica Neue", Helvetica, system-ui, sans-serif',
    body: '"Cursor Gothic", "Helvetica Neue", Helvetica, system-ui, sans-serif',
  },
  typeScale: { hero: 120, body: 30 },
  radius: 14,
};

export const meta: SlideMeta = {
  title: 'Build Something Merry',
  theme: 'cursor-brand-dark',
  createdAt: '2026-12-06T09:44:18.327Z',
};

export const transition: SlideTransition = {
  duration: 200,
  exit: {
    duration: 140,
    easing: 'cubic-bezier(0.4, 0, 1, 1)',
    keyframes: [
      { opacity: 1, transform: 'translateY(0)' },
      { opacity: 0, transform: 'translateY(-4px)' },
    ],
  },
  enter: {
    duration: 200,
    delay: 80,
    easing: 'cubic-bezier(0, 0, 0.2, 1)',
    keyframes: [
      { opacity: 0, transform: 'translateY(6px)' },
      { opacity: 1, transform: 'translateY(0)' },
    ],
  },
};

const mono =
  'ui-monospace, "SF Mono", "JetBrains Mono", Menlo, monospace';
const muted = 'rgb(237 236 236 / 0.6)';
const dim = 'rgb(237 236 236 / 0.32)';
const panel = '#1b1913';
const line = 'rgb(237 236 236 / 0.1)';
const accentSoft = 'rgb(245 78 0 / 0.45)';
const accentWash = 'rgb(245 78 0 / 0.12)';
const pad = '88px 120px 96px';
const SCRAMBLE = '!<>-_/[]{}=+*^?#01';

const CURSOR_MARK =
  "data:image/svg+xml,%3c?xml%20version='1.0'%20encoding='UTF-8'?%3e%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%20466.73%20532.09'%3e%3cpath%20fill='%23edecec'%20d='M457.43,125.94L244.42,2.96c-6.84-3.95-15.28-3.95-22.12,0L9.3,125.94c-5.75,3.32-9.3,9.46-9.3,16.11v247.99c0,6.65,3.55,12.79,9.3,16.11l213.01,122.98c6.84,3.95,15.28,3.95,22.12,0l213.01-122.98c5.75-3.32,9.3-9.46,9.3-16.11v-247.99c0-6.65-3.55-12.79-9.3-16.11h-.01ZM444.05,151.99l-205.63,356.16c-1.39,2.4-5.06,1.42-5.06-1.36v-233.21c0-4.66-2.49-8.97-6.53-11.31L24.87,145.67c-2.4-1.39-1.42-5.06,1.36-5.06h411.26c5.84,0,9.49,6.33,6.57,11.39h-.01Z'/%3e%3c/svg%3e";

const canvas: CSSProperties = {
  position: 'relative',
  width: '100%',
  height: '100%',
  background: 'var(--osd-bg)',
  color: 'var(--osd-text)',
  fontFamily: 'var(--osd-font-body)',
  overflow: 'hidden',
};

const MOTION_CSS = `
@keyframes merryFadeUp {
  from { opacity: 0; transform: translateY(16px); }
  to { opacity: 1; transform: translateY(0); }
}
@keyframes merrySnow {
  0% { transform: translateY(-24px); opacity: 0; }
  12% { opacity: 0.9; }
  100% { transform: translateY(1100px); opacity: 0.15; }
}
@keyframes merryTwinkle {
  0%, 100% { opacity: 0.28; }
  50% { opacity: 1; }
}
@keyframes merrySantaFly {
  0% { transform: translate(1620px, -190px) rotate(-12deg); opacity: 0; }
  8% { opacity: 1; }
  38% { transform: translate(980px, 18px) rotate(-8deg); opacity: 1; }
  68% { transform: translate(360px, 70px) rotate(-4deg); opacity: 1; }
  100% { transform: translate(24px, 760px) rotate(0deg); opacity: 1; }
}
@keyframes merrySantaBob {
  0%, 100% { transform: translate(24px, 760px) rotate(0deg); }
  50% { transform: translate(24px, 744px) rotate(-1.2deg); }
}
.merry-snow {
  position: absolute;
  border-radius: 50%;
  background: #fff;
  pointer-events: none;
  animation-name: merrySnow;
  animation-timing-function: linear;
  animation-iteration-count: infinite;
}
.merry-twinkle {
  animation: merryTwinkle 1.8s ease-in-out infinite;
}
.merry-santa {
  position: absolute;
  left: 0;
  top: 0;
  z-index: 6;
  pointer-events: none;
  animation:
    merrySantaFly 5.6s cubic-bezier(0.22, 0.61, 0.36, 1) both,
    merrySantaBob 2.8s ease-in-out 5.6s infinite;
}
@media (prefers-reduced-motion: reduce) {
  .merry-fade,
  .merry-snow,
  .merry-twinkle,
  .merry-santa {
    animation: none !important;
  }
  .merry-santa {
    transform: translate(24px, 760px) !important;
    opacity: 1 !important;
  }
  .merry-twinkle { opacity: 0.85 !important; }
}
`;

function ensureBrandAssets() {
  if (typeof document === 'undefined') return;
  if (document.getElementById('merry-brand-fonts')) return;
  const style = document.createElement('style');
  style.id = 'merry-brand-fonts';
  style.textContent = `
    @font-face {
      font-family: "Cursor Gothic";
      src: url("${cursorGothicRegular}") format("truetype");
      font-weight: 400;
      font-style: normal;
      font-display: swap;
    }
    @font-face {
      font-family: "Cursor Gothic";
      src: url("${cursorGothicBold}") format("truetype");
      font-weight: 700 900;
      font-style: normal;
      font-display: swap;
    }
    ${MOTION_CSS}
  `;
  document.head.appendChild(style);
}

ensureBrandAssets();

function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReduced(mq.matches);
    const onChange = () => setReduced(mq.matches);
    mq.addEventListener?.('change', onChange);
    return () => mq.removeEventListener?.('change', onChange);
  }, []);
  return reduced;
}

const ScrambleText = ({
  text,
  delay = 0,
  style,
}: {
  text: string;
  delay?: number;
  style?: CSSProperties;
}) => {
  const reduced = usePrefersReducedMotion();
  const [value, setValue] = useState(text);

  useEffect(() => {
    if (reduced) {
      setValue(text);
      return;
    }
    setValue('');
    let tick = 0;
    let interval: ReturnType<typeof setInterval> | undefined;
    const timeout = setTimeout(() => {
      interval = setInterval(() => {
        tick += 1;
        const revealed = Math.floor((tick / 22) * text.length);
        let next = '';
        for (let i = 0; i < text.length; i += 1) {
          if (text[i] === ' ') {
            next += ' ';
            continue;
          }
          next +=
            i < revealed
              ? text[i]
              : SCRAMBLE[(Math.random() * SCRAMBLE.length) | 0];
        }
        setValue(next);
        if (tick >= 22) {
          clearInterval(interval);
          setValue(text);
        }
      }, 28);
    }, delay);
    return () => {
      clearTimeout(timeout);
      if (interval) clearInterval(interval);
    };
  }, [text, delay, reduced]);

  return <span style={style}>{value || '\u00a0'}</span>;
};

const CornerMark = ({
  d,
  top,
  left,
  right,
  bottom,
  color = dim,
}: {
  d: string;
  top?: number;
  left?: number;
  right?: number;
  bottom?: number;
  color?: string;
}) => (
  <svg
    width="26"
    height="26"
    viewBox="0 0 16 16"
    aria-hidden
    style={{ position: 'absolute', top, left, right, bottom }}
  >
    <path d={d} fill="none" stroke={color} strokeWidth="1.4" />
  </svg>
);

const Corners = ({
  inset = 0,
  color = dim,
}: {
  inset?: number;
  color?: string;
}) => (
  <>
    <CornerMark d="M2 8 V2 H8" top={inset} left={inset} color={color} />
    <CornerMark d="M14 8 V2 H8" top={inset} right={inset} color={color} />
    <CornerMark d="M2 8 V14 H8" bottom={inset} left={inset} color={color} />
    <CornerMark d="M14 8 V14 H8" bottom={inset} right={inset} color={color} />
  </>
);

const Eyebrow = ({
  children,
  accent,
}: {
  children: ReactNode;
  accent?: boolean;
}) => (
  <span
    style={{
      fontFamily: mono,
      fontSize: 20,
      letterSpacing: '0.16em',
      textTransform: 'uppercase',
      color: accent ? 'var(--osd-accent)' : muted,
    }}
  >
    {children}
  </span>
);

const Footer = () => {
  const { current, total } = useSlidePageNumber();
  return (
    <div
      style={{
        position: 'absolute',
        bottom: 48,
        left: 120,
        right: 120,
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        fontFamily: mono,
        fontSize: 18,
        letterSpacing: '0.12em',
        color: dim,
      }}
    >
      <span>build something merry · prague</span>
      <span>
        {String(current).padStart(2, '0')} / {String(total).padStart(2, '0')}
      </span>
    </div>
  );
};

const AFTERPARTY_URL = 'https://www.vinohradskypivovar.cz/en/korunni/';

const AFTERPARTY_QR = [
  '0000000000000000000000000000000000000',
  '0000000000000000000000000000000000000',
  '0011111110101101000110001000111111100',
  '0010000010111101101011011010100000100',
  '0010111010101001111000010100101110100',
  '0010111010000010101010101010101110100',
  '0010111010101000011000000010101110100',
  '0010000010001101011011001100100000100',
  '0011111110101010101010101010111111100',
  '0000000000010111111000001010000000000',
  '0010011111110000001100100101001011100',
  '0000001101000011110101011100001110000',
  '0010001010101001010000101111001110100',
  '0011101000100101010010111001110010100',
  '0010101011101011010101010010110001000',
  '0001111101001000100111110100010100000',
  '0011111010000001110011100010100100000',
  '0000001001101001001000101101000110100',
  '0010001110101101011000101011111100000',
  '0001111100011110010101101011101011100',
  '0011011110010101110111011101110110100',
  '0010000100100110111001101101001110000',
  '0010111010000010001011011010010101000',
  '0011101001000110000000010101011110000',
  '0010011111010011100111101111101011100',
  '0010100000111010110111100001110011000',
  '0011000111000101101000100011111100000',
  '0000000000110001011110010110001011000',
  '0011111110111101011101000110101010000',
  '0010000010111001010111111110001110000',
  '0010111010110010011100011111111001000',
  '0010111010100100101010011001010000100',
  '0010111010001111010111011010011101100',
  '0010000010010101000001100000111011100',
  '0011111110101110010101100110011000000',
  '0000000000000000000000000000000000000',
  '0000000000000000000000000000000000000',
] as const;

const AgendaQr = ({
  matrix,
  href,
  size = 104,
  caption = 'WEB',
}: {
  matrix: readonly string[];
  href: string;
  size?: number;
  caption?: string;
}) => {
  const n = matrix.length;
  const cell = size / n;
  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: 6,
      }}
    >
      <div
        role="img"
        aria-label={`QR code linking to ${href}`}
        style={{
          width: size,
          height: size,
          background: '#edecec',
          position: 'relative',
          borderRadius: 8,
          overflow: 'hidden',
        }}
      >
        {matrix.map((row, y) =>
          row.split('').map((bit, x) =>
            bit === '1' ? (
              <div
                key={`${x}-${y}`}
                style={{
                  position: 'absolute',
                  left: x * cell,
                  top: y * cell,
                  width: cell,
                  height: cell,
                  background: '#14120b',
                }}
              />
            ) : null,
          ),
        )}
      </div>
      <span
        style={{
          fontFamily: mono,
          fontSize: 14,
          color: muted,
          letterSpacing: '0.1em',
        }}
      >
        {caption}
      </span>
    </div>
  );
};

const AgendaRow = ({
  time,
  label,
  sub,
  accent,
  qr,
}: {
  time: string;
  label: string;
  sub?: ReactNode;
  accent?: boolean;
  qr?: { matrix: readonly string[]; href: string };
}) => (
  <div
    style={{
      display: 'grid',
      gridTemplateColumns: qr ? '220px 1fr auto' : '220px 1fr',
      gap: 32,
      alignItems: qr ? 'center' : 'baseline',
      padding: '22px 0',
      borderBottom: `1px solid ${line}`,
    }}
  >
    <span
      style={{
        fontFamily: mono,
        fontSize: 26,
        color: accent ? 'var(--osd-accent)' : muted,
        letterSpacing: '0.06em',
      }}
    >
      {time}
    </span>
    <div>
      <div style={{ fontSize: 40, fontWeight: 700, lineHeight: 1.2 }}>
        {label}
      </div>
      {sub ? (
        <div
          style={{
            fontSize: 26,
            color: muted,
            marginTop: 8,
            lineHeight: 1.35,
          }}
        >
          {sub}
        </div>
      ) : null}
    </div>
    {qr ? <AgendaQr matrix={qr.matrix} href={qr.href} /> : null}
  </div>
);

const gold = '#f2c14e';
const pine = '#1f6b45';
const cranberry = '#c23b3b';

const SnowFlake = ({
  left,
  size,
  delay,
  duration,
  drift,
}: {
  left: number;
  size: number;
  delay: string;
  duration: string;
  drift: number;
}) => (
  <span
    className="merry-snow"
    aria-hidden
    style={{
      left,
      width: size,
      height: size,
      animationDelay: delay,
      animationDuration: duration,
      opacity: 0.85,
      boxShadow: `${drift}px 0 0 0 rgb(255 255 255 / 0.35)`,
    }}
  />
);

const OpeningSnow = () => (
  <div
    aria-hidden
    style={{
      position: 'absolute',
      inset: 0,
      overflow: 'hidden',
      pointerEvents: 'none',
      zIndex: 2,
    }}
  >
    <SnowFlake left={80} size={6} delay="-1.2s" duration="9s" drift={10} />
    <SnowFlake left={180} size={4} delay="-4s" duration="11s" drift={-8} />
    <SnowFlake left={310} size={8} delay="-2.4s" duration="13s" drift={14} />
    <SnowFlake left={460} size={5} delay="-6s" duration="10s" drift={-12} />
    <SnowFlake left={620} size={7} delay="-0.6s" duration="12s" drift={8} />
    <SnowFlake left={760} size={4} delay="-3.2s" duration="8.5s" drift={-6} />
    <SnowFlake left={900} size={9} delay="-5.1s" duration="14s" drift={16} />
    <SnowFlake left={1040} size={5} delay="-1.8s" duration="9.5s" drift={-10} />
    <SnowFlake left={1180} size={6} delay="-7s" duration="11.5s" drift={12} />
    <SnowFlake left={1340} size={4} delay="-2.8s" duration="8s" drift={-14} />
    <SnowFlake left={1500} size={8} delay="-4.6s" duration="12.5s" drift={9} />
    <SnowFlake left={1660} size={5} delay="-0.4s" duration="10.5s" drift={-8} />
    <SnowFlake left={1800} size={7} delay="-6.4s" duration="13.5s" drift={11} />
  </div>
);

const OpeningLights = () => (
  <svg
    aria-hidden
    width="1920"
    height="1080"
    viewBox="0 0 1920 1080"
    style={{
      position: 'absolute',
      inset: 0,
      pointerEvents: 'none',
      zIndex: 4,
    }}
  >
    <path
      d="M40 36 C 220 78, 380 8, 560 40 S 900 86, 1100 34 S 1500 8, 1880 42"
      fill="none"
      stroke={pine}
      strokeWidth="3"
      opacity="0.85"
    />
    <circle className="merry-twinkle" cx="120" cy="58" r="7" fill={cranberry} />
    <circle className="merry-twinkle" cx="280" cy="28" r="6" fill={gold} style={{ animationDelay: '0.3s' }} />
    <circle className="merry-twinkle" cx="460" cy="52" r="7" fill="#7dcea0" style={{ animationDelay: '0.7s' }} />
    <circle className="merry-twinkle" cx="680" cy="24" r="6" fill={cranberry} style={{ animationDelay: '0.15s' }} />
    <circle className="merry-twinkle" cx="900" cy="62" r="7" fill={gold} style={{ animationDelay: '0.9s' }} />
    <circle className="merry-twinkle" cx="1120" cy="30" r="6" fill="#7dcea0" style={{ animationDelay: '0.45s' }} />
    <circle className="merry-twinkle" cx="1340" cy="56" r="7" fill={cranberry} style={{ animationDelay: '1.1s' }} />
    <circle className="merry-twinkle" cx="1560" cy="26" r="6" fill={gold} style={{ animationDelay: '0.2s' }} />
    <circle className="merry-twinkle" cx="1760" cy="50" r="7" fill="#7dcea0" style={{ animationDelay: '0.6s' }} />
    <circle className="merry-twinkle" cx="36" cy="220" r="6" fill={gold} style={{ animationDelay: '0.4s' }} />
    <circle className="merry-twinkle" cx="36" cy="420" r="6" fill={cranberry} style={{ animationDelay: '0.8s' }} />
    <circle className="merry-twinkle" cx="36" cy="640" r="6" fill="#7dcea0" style={{ animationDelay: '0.1s' }} />
    <circle className="merry-twinkle" cx="1884" cy="220" r="6" fill={cranberry} style={{ animationDelay: '0.55s' }} />
    <circle className="merry-twinkle" cx="1884" cy="440" r="6" fill={gold} style={{ animationDelay: '1s' }} />
    <circle className="merry-twinkle" cx="1884" cy="680" r="6" fill="#7dcea0" style={{ animationDelay: '0.25s' }} />
  </svg>
);

const SantaFlight = () => (
  <div className="merry-santa" aria-hidden>
    <svg width="560" height="210" viewBox="0 0 640 240">
      <path
        d="M575 170 C 600 150, 615 130, 630 108"
        fill="none"
        stroke={gold}
        strokeWidth="2"
        strokeDasharray="4 6"
        opacity="0.8"
      />
      <circle className="merry-twinkle" cx="598" cy="148" r="3" fill={gold} />
      <circle className="merry-twinkle" cx="618" cy="112" r="2.4" fill="#fff" style={{ animationDelay: '0.3s' }} />
      <circle className="merry-twinkle" cx="586" cy="118" r="2.2" fill={cranberry} style={{ animationDelay: '0.7s' }} />
      <path d="M608 92 L612 82 L616 92 L626 96 L616 100 L612 110 L608 100 L598 96 Z" fill={gold} />
      <path d="M560 150 L564 142 L568 150 L576 154 L568 158 L564 166 L560 158 L552 154 Z" fill="#fff" opacity="0.85" />
      <path
        d="M70 86 C 54 64, 40 54, 24 44 M 48 68 L 34 58 M 40 60 L 30 68 M 66 78 C 80 58, 96 46, 112 34 M 86 56 L 100 44 M 92 50 L 104 58"
        fill="none"
        stroke="#4a2e18"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <path d="M88 130 Q 150 108 186 132 Q 176 168 118 170 Q 78 166 72 146 Z" fill="#8a5a34" />
      <path d="M78 140 Q 48 128 58 108" fill="#8a5a34" />
      <circle cx="62" cy="102" r="20" fill="#8a5a34" />
      <ellipse cx="42" cy="110" rx="14" ry="9" fill="#6e4524" />
      <circle cx="28" cy="112" r="12" fill="#ff3b3b" opacity="0.35" />
      <circle cx="28" cy="112" r="6.5" fill="#ff2424" />
      <circle cx="26" cy="110" r="2" fill="#fff" />
      <circle cx="68" cy="98" r="2.2" fill="#1b1913" />
      <ellipse cx="74" cy="88" rx="6" ry="8" fill="#6e4524" />
      <path d="M96 158 L 86 196 L 100 198 L 108 162 Z M 116 162 L 112 200 L 126 200 L 128 164 Z M 144 158 L 150 196 L 164 194 L 156 156 Z M 164 152 L 176 188 L 190 184 L 174 148 Z" fill="#5c3a22" />
      <circle cx="108" cy="140" r="5" fill="#1b1913" />
      <circle cx="108" cy="140" r="2.4" fill={gold} />
      <path
        d="M188 96 C 174 76, 162 66, 148 56 M 170 80 L 156 70 M 162 72 L 152 82 M 184 90 C 200 72, 216 60, 232 48 M 206 68 L 220 56 M 212 62 L 224 70"
        fill="none"
        stroke="#4a2e18"
        strokeWidth="3.4"
        strokeLinecap="round"
      />
      <path d="M196 138 Q 248 120 276 140 Q 268 170 220 172 Q 188 168 184 150 Z" fill="#7a4e2c" />
      <circle cx="176" cy="116" r="16" fill="#7a4e2c" />
      <ellipse cx="160" cy="122" rx="10" ry="7" fill="#5c3a22" />
      <circle cx="150" cy="124" r="3.5" fill="#3d2616" />
      <circle cx="180" cy="112" r="1.8" fill="#1b1913" />
      <path d="M206 160 L 198 196 L 212 198 L 218 162 Z M 226 162 L 224 198 L 238 198 L 236 162 Z M 250 156 L 258 192 L 272 188 L 260 152 Z" fill="#5c3a22" />
      <path d="M120 136 C 180 124, 230 132, 300 152" fill="none" stroke="#e7c56a" strokeWidth="2.4" />
      <path d="M100 118 C 190 96, 250 108, 320 140" fill="none" stroke="#e7c56a" strokeWidth="1.6" />
      <path d="M300 208 C 390 234, 530 226, 590 190" fill="none" stroke="#eeeae2" strokeWidth="7" strokeLinecap="round" />
      <path d="M308 194 C 390 216, 520 210, 572 180" fill="none" stroke="#c8c3b8" strokeWidth="4" strokeLinecap="round" />
      <path d="M300 200 C 278 192, 274 172, 302 166" fill="none" stroke="#eeeae2" strokeWidth="5" strokeLinecap="round" />
      <path d="M360 190 V 168 M 520 182 V 160" stroke="#c8c3b8" strokeWidth="3" />
      <path d="M318 186 L 332 156 H 548 Q 578 156 572 188 Q 450 206 328 190 Z" fill={cranberry} />
      <path d="M332 156 H 560" fill="none" stroke={gold} strokeWidth="3" />
      <path d="M548 156 Q 604 136 582 104 Q 560 122 568 152" fill={cranberry} stroke={gold} strokeWidth="2" />
      <ellipse cx="530" cy="128" rx="34" ry="26" fill={pine} />
      <path d="M516 112 Q 530 98 546 112" fill="none" stroke="#d8c27a" strokeWidth="2" />
      <rect x="500" y="112" width="16" height="14" rx="2" fill={gold} />
      <rect x="514" y="104" width="14" height="12" rx="2" fill={cranberry} />
      <path d="M360 168 Q 400 160 455 168 L 448 188 Q 400 196 366 186 Z" fill="#9b1d2a" />
      <ellipse cx="390" cy="186" rx="14" ry="7" fill="#1b1913" />
      <ellipse cx="430" cy="188" rx="14" ry="7" fill="#1b1913" />
      <path d="M372 118 L 356 164 H 456 L 442 118 Q 406 104 372 118 Z" fill={cranberry} />
      <rect x="358" y="156" width="98" height="10" rx="3" fill="#fff" />
      <rect x="366" y="134" width="82" height="14" rx="2" fill="#1b1913" />
      <rect x="398" y="128" width="18" height="26" rx="2" fill={gold} />
      <circle cx="414" cy="92" r="16" fill="#f3d5b8" />
      <path d="M398 98 Q 414 124 432 98 Q 414 112 398 98" fill="#fff" />
      <path d="M398 88 Q 414 48 448 82 L 436 92 Q 414 70 402 90 Z" fill={cranberry} />
      <ellipse cx="416" cy="90" rx="18" ry="6" fill="#fff" />
      <circle cx="448" cy="68" r="7" fill="#fff" />
      <circle cx="408" cy="90" r="1.6" fill="#1b1913" />
      <path d="M386 132 Q 330 142 292 156" fill="none" stroke="#9b1d2a" strokeWidth="8" strokeLinecap="round" />
      <circle cx="288" cy="158" r="6" fill="#f3d5b8" />
    </svg>
  </div>
);

const PRAGUE_CALENDAR_URL = 'https://luma.com/spacexsi-prague';
const BRNO_CALENDAR_URL = 'https://luma.com/spacexai-brno';

const PRAGUE_CALENDAR_QR = [
  '000000000000000000000000000000000',
  '000000000000000000000000000000000',
  '001111111011111000010000111111100',
  '001000001000110000101100100000100',
  '001011101001111101110010101110100',
  '001011101010000011101000101110100',
  '001011101010111110100000101110100',
  '001000001011100111011100100000100',
  '001111111010101010101010111111100',
  '000000000011111010011100000000000',
  '001000101111001111110111111100100',
  '001001000110000000011000101111100',
  '000110111101000111010010000000100',
  '000001010000011101111001010101100',
  '001001101111010100011111000001000',
  '000100010100111110111000111111100',
  '001101011110111000111001100110100',
  '001101100001100010011000001001100',
  '001101101010100111010101000001000',
  '001000100010111000000000111101100',
  '000011101000101111010010000010100',
  '000010000011100101010100000001100',
  '001101101011110100010111111100100',
  '000000000010011111100010001000100',
  '001111111011100001000110101110100',
  '001000001000110011010110001001100',
  '001011101011011110110111111100000',
  '001011101001001001101001010000100',
  '001011101001011001010111000111100',
  '001000001000010100011010010101100',
  '001111111010000110010111010101000',
  '000000000000000000000000000000000',
  '000000000000000000000000000000000',
] as const;

const BRNO_CALENDAR_QR = [
  '000000000000000000000000000000000',
  '000000000000000000000000000000000',
  '001111111011010000010000111111100',
  '001000001000010000101100100000100',
  '001011101001111101110010101110100',
  '001011101011101011101000101110100',
  '001011101010100110101000101110100',
  '001000001010100111001100100000100',
  '001111111010101010101010111111100',
  '000000000010100010011100000000000',
  '001000101111001111110111111100100',
  '001110110110011000011000101111100',
  '001111101111101111010010000000100',
  '000000110100001101111001010101100',
  '001001011010101100011111000001000',
  '001111000001101110111000111111100',
  '001001001101110000111001100110100',
  '000111100000110010011000001001100',
  '001100101000001111110101000001000',
  '001100110101001000001000111101100',
  '000001001100111111000010000010100',
  '000001100000010101110100000001100',
  '001100101101100100010111111100100',
  '000000000011100110100010001000100',
  '001111111010000000100110101110100',
  '001000001001110010010110001001000',
  '001011101011011111010111111101100',
  '001011101000100000011001010001000',
  '001011101001101001001111000111100',
  '001000001001000000010010010101100',
  '001111111010101011010111010101000',
  '000000000000000000000000000000000',
  '000000000000000000000000000000000',
] as const;

const CommunityUpdate: Page = () => (
  <div
    style={{
      ...canvas,
      padding: pad,
      display: 'flex',
      flexDirection: 'column',
      boxSizing: 'border-box',
    }}
  >
    <Corners inset={14} />
    <Eyebrow>community</Eyebrow>
    <h2
      style={{
        fontFamily: 'var(--osd-font-display)',
        fontSize: 58,
        fontWeight: 800,
        margin: '12px 0 28px',
        lineHeight: 1.05,
      }}
    >
      Grok Build community update.
    </h2>
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: '1.15fr 0.85fr',
        gap: 36,
        flex: 1,
        maxWidth: 1680,
        minHeight: 0,
        alignContent: 'start',
      }}
    >
      <div style={{ display: 'flex', flexDirection: 'column', gap: 28 }}>
        <div>
          <span
            style={{
              fontFamily: mono,
              fontSize: 18,
              color: 'var(--osd-accent)',
              letterSpacing: '0.14em',
            }}
          >
            2027 PLANS
          </span>
          <p
            style={{
              fontSize: 32,
              fontWeight: 700,
              lineHeight: 1.35,
              margin: '14px 0 0',
            }}
          >
            At least one event each quarter — Meetup, Hackathon, or Workshop.
          </p>
          <p
            style={{
              fontSize: 28,
              color: muted,
              lineHeight: 1.45,
              margin: '16px 0 0',
            }}
          >
            Focus stays on the Grok family (Build & Bot). We are expanding
            events to Brno.
          </p>
        </div>
        <div
          style={{
            marginTop: 'auto',
            padding: '24px 28px',
            borderRadius: 14,
            background: accentWash,
            border: `1px solid ${accentSoft}`,
          }}
        >
          <span
            style={{
              fontFamily: mono,
              fontSize: 18,
              color: 'var(--osd-accent)',
              letterSpacing: '0.14em',
            }}
          >
            2026 IN A NUTSHELL · 6 EVENTS
          </span>
          <p
            style={{
              fontSize: 26,
              lineHeight: 1.45,
              margin: '12px 0 0',
              color: 'var(--osd-text)',
            }}
          >
            1 Café Cursor · 2 Cursor meetups · 2 Cursor hackathons · GrokBot
            workshop
          </p>
        </div>
      </div>
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: 20,
          minHeight: 0,
        }}
      >
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: 18,
            flex: 1,
            minHeight: 0,
          }}
        >
          {(
            [
              {
                city: 'PRAGUE',
                matrix: PRAGUE_CALENDAR_QR,
                href: PRAGUE_CALENDAR_URL,
              },
              {
                city: 'BRNO',
                matrix: BRNO_CALENDAR_QR,
                href: BRNO_CALENDAR_URL,
              },
            ] as const
          ).map(({ city, matrix, href }) => (
            <div
              key={city}
              style={{
                position: 'relative',
                background: panel,
                border: `1px solid ${line}`,
                borderRadius: 14,
                padding: '28px 22px 24px',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: 16,
                minHeight: 0,
              }}
            >
              <Corners inset={10} />
              <span
                style={{
                  fontFamily: mono,
                  fontSize: 16,
                  color: 'var(--osd-accent)',
                  letterSpacing: '0.14em',
                }}
              >
                SUBSCRIBE
              </span>
              <p
                style={{
                  fontSize: 26,
                  fontWeight: 700,
                  lineHeight: 1.2,
                  margin: 0,
                  textAlign: 'center',
                }}
              >
                {city}
              </p>
              <AgendaQr matrix={matrix} href={href} size={152} caption="CALENDAR" />
            </div>
          ))}
        </div>
        <p
          style={{
            fontSize: 22,
            lineHeight: 1.4,
            margin: 0,
            color: muted,
            textAlign: 'center',
          }}
        >
          We can't create such a great local community without you!
          <br />
          We have 877 members and we keep growing.
        </p>
      </div>
    </div>
    <Footer />
  </div>
);

const Opening: Page = () => {
  const reduced = usePrefersReducedMotion();
  const fade = (delayMs: number): CSSProperties =>
    reduced
      ? {}
      : {
          animation: 'merryFadeUp 0.55s cubic-bezier(0,0,0.2,1) both',
          animationDelay: `${delayMs}ms`,
        };

  return (
    <div
      style={{
        ...canvas,
        position: 'relative',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        padding: '0 120px 100px',
        boxSizing: 'border-box',
      }}
    >
      <div
        aria-hidden
        style={{
          position: 'absolute',
          inset: 0,
          pointerEvents: 'none',
          background:
            'radial-gradient(820px 380px at 100% 0%, rgb(194 59 59 / 0.22), transparent 70%), radial-gradient(720px 460px at 0% 100%, rgb(31 107 69 / 0.28), transparent 72%)',
        }}
      />
      <OpeningSnow />
      <OpeningLights />
      <SantaFlight />
      <Corners inset={48} color="rgb(242 193 78 / 0.7)" />
      <img
        src={CURSOR_MARK}
        alt=""
        aria-hidden
        style={{
          width: 56,
          height: 56,
          marginBottom: 40,
          position: 'relative',
          zIndex: 5,
          ...fade(0),
        }}
      />
      <span
        style={{
          fontFamily: mono,
          fontSize: 24,
          letterSpacing: '0.22em',
          color: gold,
          position: 'relative',
          zIndex: 5,
          ...fade(80),
        }}
      >
        09 . 12 . 2026 · PRAGUE · IPFABRIC
      </span>
      <h1
        style={{
          fontFamily: 'var(--osd-font-display)',
          fontWeight: 800,
          fontSize: 110,
          lineHeight: 1.02,
          margin: '32px 0 0',
          letterSpacing: '-0.03em',
          position: 'relative',
          zIndex: 5,
        }}
      >
        <ScrambleText text="Build Something" delay={200} />
        <br />
        <ScrambleText
          text="Merry"
          delay={480}
          style={{
            color: gold,
            textShadow: '0 0 28px rgb(242 193 78 / 0.35)',
          }}
        />
        <span
          aria-hidden
          style={{
            color: cranberry,
            fontSize: 48,
            marginLeft: 18,
            verticalAlign: 'middle',
          }}
        >
          ✦
        </span>
      </h1>
      <p
        style={{
          fontSize: 36,
          color: muted,
          marginTop: 36,
          maxWidth: 1100,
          lineHeight: 1.5,
          position: 'relative',
          zIndex: 5,
          ...fade(900),
        }}
      >
        Grok Build Prague Hackathon · SpaceXSi
        <br />
        Thanks for coming!
      </p>
      <Footer />
    </div>
  );
};

const Agenda: Page = () => {
  return (
    <div
      style={{
        ...canvas,
        padding: pad,
        display: 'flex',
        flexDirection: 'column',
        boxSizing: 'border-box',
      }}
    >
      <Corners inset={14} />
      <Eyebrow>agenda</Eyebrow>
      <h2
        style={{
          fontFamily: 'var(--osd-font-display)',
          fontSize: 58,
          fontWeight: 800,
          margin: '12px 0 20px',
          lineHeight: 1.05,
        }}
      >
        One day to ship merry.
      </h2>
      <div style={{ flex: 1, maxWidth: 1680 }}>
        <AgendaRow
          time="10:00"
          label="Doors Open"
          sub="Settle in, grab a seat, meet the room"
        />
        <AgendaRow
          time="10:30"
          label="Kickoff"
          sub="Briefing, tracks, find your teammates"
        />
        <AgendaRow
          time="17:00–18:00"
          label="Project Presentations"
          sub="Show what you built — working demos"
        />
        <AgendaRow
          time="18:15"
          label="Winners Announcement"
          sub="Top 3 projects · prize handover"
        />
        <AgendaRow
          time="19:00"
          label="Afterparty"
          sub={
            <>
              Sponsored by BetterStack
              <br />
              Vinohradsky pivovar · Korunni 2506/106, 101 00 Prague
              10-Vinohrady
            </>
          }
          accent
          qr={{ matrix: AFTERPARTY_QR, href: AFTERPARTY_URL }}
        />
      </div>
      <Footer />
    </div>
  );
};

const JURY_PHOTO_SIZE = 220;
const CREW_PHOTO_SIZE = 96;

const ProfilePhoto = ({
  name,
  photo,
  initials,
  size,
}: {
  name: string;
  photo?: string;
  initials: string;
  size: number;
}) =>
  photo ? (
    <img
      src={photo}
      alt={name}
      width={size}
      height={size}
      style={{
        width: size,
        height: size,
        borderRadius: '50%',
        objectFit: 'cover',
        display: 'block',
        flexShrink: 0,
        border: `2px solid ${accentSoft}`,
        background: panel,
      }}
    />
  ) : (
    <div
      aria-label={`${name} (photo unavailable)`}
      style={{
        width: size,
        height: size,
        borderRadius: '50%',
        flexShrink: 0,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: accentWash,
        border: `2px solid ${accentSoft}`,
        fontFamily: mono,
        fontSize: Math.round(size * 0.29),
        fontWeight: 700,
        letterSpacing: '0.06em',
        color: 'var(--osd-accent)',
      }}
    >
      {initials}
    </div>
  );

const JuryCard = ({
  n,
  name,
  role,
  intro,
  photo,
  initials,
}: {
  n: string;
  name: string;
  role: string;
  intro: string;
  photo?: string;
  initials: string;
}) => (
  <div
    style={{
      position: 'relative',
      background: panel,
      border: `1px solid ${line}`,
      borderRadius: 14,
      padding: '28px 32px',
      display: 'flex',
      flexDirection: 'column',
      gap: 12,
      minHeight: 0,
    }}
  >
    <Corners inset={12} />
    <span
      style={{
        fontFamily: mono,
        fontSize: 18,
        color: 'var(--osd-accent)',
        letterSpacing: '0.14em',
      }}
    >
      {n}
    </span>
    <span style={{ fontSize: 32, fontWeight: 700, lineHeight: 1.15 }}>
      {name}
    </span>
    <span style={{ fontSize: 22, color: muted, lineHeight: 1.3 }}>{role}</span>
    <div style={{ paddingTop: 8 }}>
      <ProfilePhoto
        name={name}
        photo={photo}
        initials={initials}
        size={JURY_PHOTO_SIZE}
      />
    </div>
    <span
      style={{
        fontFamily: mono,
        fontSize: 20,
        color: 'var(--osd-accent)',
        letterSpacing: '0.06em',
        marginTop: 'auto',
        paddingTop: 8,
      }}
    >
      {intro}
    </span>
  </div>
);

const Jury: Page = () => (
  <div
    style={{
      ...canvas,
      padding: pad,
      display: 'flex',
      flexDirection: 'column',
      boxSizing: 'border-box',
    }}
  >
    <Corners inset={14} />
    <Eyebrow>jury</Eyebrow>
    <h2
      style={{
        fontFamily: 'var(--osd-font-display)',
        fontSize: 58,
        fontWeight: 800,
        margin: '10px 0 22px',
        lineHeight: 1.05,
      }}
    >
      Who scores tonight.
    </h2>
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: '1fr 1fr 1fr',
        gap: 24,
        flex: 1,
        maxWidth: 1680,
        minHeight: 0,
        alignItems: 'stretch',
      }}
    >
      <JuryCard
        n="01"
        name="Pavel Bykov"
        role="CEO, IPFabric"
        intro="Hosts the venue"
        photo={photoPavel}
        initials="PB"
      />
      <JuryCard
        n="02"
        name="Petr Podrouzek"
        role="CTO, IPFabric"
        intro="Leads the craft"
        photo={photoPetr}
        initials="PP"
      />
      <JuryCard
        n="03"
        name="BetterStack"
        role="Product Engineer, BetterStack"
        intro="Name TBA soon"
        initials="BS"
      />
    </div>
    <Footer />
  </div>
);

type CrewLink = { label: string; src: string; href: string };

const CrewQr = ({
  label,
  src,
  href,
  size = 112,
}: CrewLink & { size?: number }) => (
  <div
    style={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      gap: 6,
    }}
  >
    <div
      style={{
        width: size,
        height: size,
        padding: 6,
        boxSizing: 'border-box',
        background: '#edecec',
        borderRadius: 8,
      }}
    >
      <img
        src={src}
        alt={`${label} QR — ${href}`}
        width={size - 12}
        height={size - 12}
        style={{ display: 'block', width: '100%', height: '100%' }}
      />
    </div>
    <span
      style={{
        fontFamily: mono,
        fontSize: 14,
        color: muted,
        letterSpacing: '0.1em',
      }}
    >
      {label}
    </span>
  </div>
);

const CrewCard = ({
  n,
  name,
  photo,
  initials,
  role = 'Grok Build Ambassador',
  links,
}: {
  n: string;
  name: string;
  photo?: string;
  initials: string;
  role?: string;
  links?: CrewLink[];
}) => (
  <div
    style={{
      position: 'relative',
      background: panel,
      border: `1px solid ${line}`,
      borderRadius: 14,
      padding: '28px 32px',
      display: 'flex',
      flexDirection: 'row',
      alignItems: 'stretch',
      gap: 20,
      minHeight: links?.length ? 196 : 0,
    }}
  >
    <Corners inset={12} />
    <ProfilePhoto
      name={name}
      photo={photo}
      initials={initials}
      size={CREW_PHOTO_SIZE}
    />
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        gap: 12,
        flex: 1,
        minWidth: 0,
      }}
    >
      <span
        style={{
          fontFamily: mono,
          fontSize: 18,
          color: 'var(--osd-accent)',
          letterSpacing: '0.14em',
        }}
      >
        {n}
      </span>
      <span style={{ fontSize: 34, fontWeight: 700, lineHeight: 1.15 }}>
        {name}
      </span>
      <span
        style={{
          fontFamily: mono,
          fontSize: 20,
          color: 'var(--osd-accent)',
          letterSpacing: '0.06em',
          marginTop: 'auto',
          paddingTop: 8,
        }}
      >
        {role}
      </span>
    </div>
    {links?.length ? (
      <div
        style={{
          display: 'flex',
          flexDirection: 'row',
          alignItems: 'center',
          gap: 14,
          flexShrink: 0,
          marginLeft: 'auto',
        }}
      >
        {links.length > 1 ? (
          <>
            <CrewQr {...links[0]} size={104} />
            <CrewQr {...links[1]} size={104} />
          </>
        ) : (
          <CrewQr {...links[0]} size={120} />
        )}
      </div>
    ) : null}
  </div>
);

const Crew: Page = () => (
  <div
    style={{
      ...canvas,
      padding: pad,
      display: 'flex',
      flexDirection: 'column',
      boxSizing: 'border-box',
    }}
  >
    <Corners inset={14} />
    <Eyebrow>crew</Eyebrow>
    <h2
      style={{
        fontFamily: 'var(--osd-font-display)',
        fontSize: 58,
        fontWeight: 800,
        margin: '8px 0 16px',
        lineHeight: 1.05,
      }}
    >
      <ScrambleText text="Hosting Crew" delay={160} />
    </h2>
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        gap: 16,
        flex: 1,
        maxWidth: 1680,
        minHeight: 0,
        alignContent: 'stretch',
        alignItems: 'stretch',
      }}
    >
      <CrewCard
        n="01"
        name="Mariana Klimsova"
        photo={photoMariana}
        initials="ME"
        role="IPFabric"
        links={[
          {
            label: 'LI',
            src: marianaLiQr,
            href: 'https://www.linkedin.com/in/marianaecegiova',
          },
        ]}
      />
      <CrewCard
        n="02"
        name="Katka Kolarova"
        photo={photoKatka}
        initials="KK"
        role="Mergit"
        links={[
          {
            label: 'LI',
            src: katkaLiQr,
            href: 'https://www.linkedin.com/in/kate%C5%99ina-kol%C3%A1%C5%99ov%C3%A1-871520a6/',
          },
        ]}
      />
      <CrewCard
        n="03"
        name="Dejan Lazeski"
        photo={photoDejan}
        initials="DL"
        links={[
          { label: 'X', src: dejanXQr, href: 'https://x.com/lazeski' },
          {
            label: 'LI',
            src: dejanLiQr,
            href: 'https://www.linkedin.com/in/dejanlazeski/',
          },
        ]}
      />
      <CrewCard
        n="04"
        name="Chin Man Yeung"
        photo={photoChin}
        initials="CY"
        links={[
          { label: 'X', src: chinXQr, href: 'https://x.com/busyxin' },
          {
            label: 'LI',
            src: chinLiQr,
            href: 'https://www.linkedin.com/in/cmyeung',
          },
        ]}
      />
      <CrewCard
        n="05"
        name="Kornel Dubieniecki"
        photo={photoKornel}
        initials="KD"
        links={[
          { label: 'X', src: kornelXQr, href: 'https://x.com/lekterable' },
          {
            label: 'LI',
            src: kornelLiQr,
            href: 'https://www.linkedin.com/in/lekterable',
          },
        ]}
      />
      <CrewCard
        n="06"
        name="Ivo Klimsa"
        photo={photoIvo}
        initials="IK"
        links={[
          { label: 'X', src: ivoXQr, href: 'https://x.com/IvoKlimsa' },
          {
            label: 'LI',
            src: ivoLiQr,
            href: 'https://www.linkedin.com/in/ivoklimsa',
          },
        ]}
      />
    </div>
    <Footer />
  </div>
);

/** Matches partner name type — logos must not exceed this optical height. */
const PARTNER_NAME_SIZE = 44;
const PARTNER_ROW_HEIGHT = Math.round(PARTNER_NAME_SIZE * 1.15);

const PartnerLogo = ({
  src,
  alt,
  height = PARTNER_NAME_SIZE,
  maxWidth = 420,
}: {
  src: string;
  alt: string;
  height?: number;
  maxWidth?: number;
}) => (
  <img
    src={src}
    alt={alt}
    style={{
      height,
      width: 'auto',
      maxWidth,
      maxHeight: PARTNER_NAME_SIZE,
      objectFit: 'contain',
      display: 'block',
      background: 'transparent',
    }}
  />
);

const PartnerCard = ({
  n,
  name,
  logo,
  showName = true,
}: {
  n: string;
  name: string;
  logo: string;
  showName?: boolean;
}) => (
  <div
    style={{
      position: 'relative',
      background: panel,
      border: `1px solid ${line}`,
      borderRadius: 14,
      padding: '36px 36px',
      display: 'flex',
      flexDirection: 'column',
      gap: 18,
      minHeight: 240,
    }}
  >
    <Corners inset={12} />
    <span
      style={{
        fontFamily: mono,
        fontSize: 18,
        color: 'var(--osd-accent)',
        letterSpacing: '0.14em',
      }}
    >
      {n}
    </span>
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: 24,
        flexWrap: 'nowrap',
        height: PARTNER_ROW_HEIGHT,
        minHeight: PARTNER_ROW_HEIGHT,
      }}
    >
      <PartnerLogo src={logo} alt={`${name} logo`} height={PARTNER_NAME_SIZE} />
      {showName ? (
        <span
          style={{
            fontSize: PARTNER_NAME_SIZE,
            fontWeight: 700,
            lineHeight: 1.15,
          }}
        >
          {name}
        </span>
      ) : null}
    </div>
    <span
      style={{
        fontFamily: mono,
        fontSize: 22,
        color: muted,
        letterSpacing: '0.06em',
        marginTop: 'auto',
      }}
    >
      partner
    </span>
  </div>
);

const Partners: Page = () => (
  <div
    style={{
      ...canvas,
      padding: pad,
      display: 'flex',
      flexDirection: 'column',
      boxSizing: 'border-box',
    }}
  >
    <Corners inset={14} />
    <Eyebrow>partners</Eyebrow>
    <h2
      style={{
        fontFamily: 'var(--osd-font-display)',
        fontSize: 58,
        fontWeight: 800,
        margin: '12px 0 36px',
        lineHeight: 1.05,
      }}
    >
      Partners today.
    </h2>
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        gap: 28,
        maxWidth: 1680,
        flex: 1,
        alignContent: 'start',
      }}
    >
      <PartnerCard n="01" name="SpaceXSi" logo={logoSpacexai} />
      <PartnerCard
        n="02"
        name="IPFabric"
        logo={logoIpfabric}
        showName={false}
      />
      <PartnerCard
        n="03"
        name="BetterStack"
        logo={logoBetterstack}
        showName={false}
      />
      <PartnerCard n="04" name="Mergit" logo={logoMergit} />
    </div>
    <Footer />
  </div>
);

const Format: Page = () => {
  const reduced = usePrefersReducedMotion();
  const fade = (delayMs: number): CSSProperties =>
    reduced
      ? {}
      : {
          animation: 'merryFadeUp 0.55s cubic-bezier(0,0,0.2,1) both',
          animationDelay: `${delayMs}ms`,
        };

  return (
    <div
      style={{
        ...canvas,
        padding: pad,
        display: 'flex',
        flexDirection: 'column',
        boxSizing: 'border-box',
      }}
    >
      <Corners inset={14} />
      <Eyebrow>the format</Eyebrow>
      <h2
        style={{
          fontFamily: 'var(--osd-font-display)',
          fontSize: 58,
          fontWeight: 800,
          margin: '12px 0 36px',
          lineHeight: 1.05,
        }}
      >
        Ship it your way.
      </h2>
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: 28,
          flex: 1,
          maxWidth: 1680,
          minHeight: 0,
          alignContent: 'start',
        }}
      >
        <div
          className="merry-fade"
          style={{
            position: 'relative',
            background: panel,
            border: `1px solid ${line}`,
            borderRadius: 14,
            padding: '48px 44px',
            display: 'flex',
            flexDirection: 'column',
            gap: 20,
            minHeight: 360,
            ...fade(120),
          }}
        >
          <Corners inset={12} />
          <span
            style={{
              fontFamily: mono,
              fontSize: 18,
              color: 'var(--osd-accent)',
              letterSpacing: '0.14em',
            }}
          >
            01
          </span>
          <span style={{ fontSize: 52, fontWeight: 800, lineHeight: 1.15 }}>
            Team or individual
          </span>
          <span style={{ fontSize: 28, color: muted, lineHeight: 1.4 }}>
            Solo or with friends — teams of 2–3 recommended.
          </span>
        </div>
        <div
          className="merry-fade"
          style={{
            position: 'relative',
            background: panel,
            border: `1px solid ${line}`,
            borderRadius: 14,
            padding: '48px 44px',
            display: 'flex',
            flexDirection: 'column',
            gap: 20,
            minHeight: 360,
            ...fade(320),
          }}
        >
          <Corners inset={12} />
          <span
            style={{
              fontFamily: mono,
              fontSize: 18,
              color: 'var(--osd-accent)',
              letterSpacing: '0.14em',
            }}
          >
            02
          </span>
          <span style={{ fontSize: 52, fontWeight: 800, lineHeight: 1.15 }}>
            Top 3 projects get prizes
          </span>
          <span style={{ fontSize: 28, color: muted, lineHeight: 1.4 }}>
            Show a working product. Jury picks the winners.
          </span>
        </div>
      </div>
      <Footer />
    </div>
  );
};

const ScoreRow = ({
  n,
  label,
  question,
  weight,
}: {
  n: string;
  label: string;
  question: string;
  weight: string;
}) => (
  <div
    style={{
      display: 'grid',
      gridTemplateColumns: '220px 1fr 200px',
      gap: 28,
      alignItems: 'baseline',
      padding: '26px 0',
      borderBottom: `1px solid ${line}`,
    }}
  >
    <span
      style={{
        fontFamily: mono,
        fontSize: 22,
        color: 'var(--osd-accent)',
        letterSpacing: '0.06em',
      }}
    >
      {n} · {label}
    </span>
    <span style={{ fontSize: 32, fontWeight: 700, lineHeight: 1.25 }}>
      {question}
    </span>
    <span
      style={{
        fontFamily: mono,
        fontSize: 28,
        color: 'var(--osd-accent)',
        letterSpacing: '0.04em',
        textAlign: 'right',
      }}
    >
      {weight}
    </span>
  </div>
);

const Scoring: Page = () => (
  <div
    style={{
      ...canvas,
      padding: pad,
      display: 'flex',
      flexDirection: 'column',
      boxSizing: 'border-box',
    }}
  >
    <Corners inset={14} />
    <Eyebrow>judging</Eyebrow>
    <h2
      style={{
        fontFamily: 'var(--osd-font-display)',
        fontSize: 58,
        fontWeight: 800,
        margin: '12px 0 28px',
        lineHeight: 1.05,
      }}
    >
      Working product first.
    </h2>
    <div style={{ flex: 1, maxWidth: 1680, minHeight: 0 }}>
      <ScoreRow
        n="01"
        label="Execution"
        question="Does it work? What was actually built?"
        weight="1–5"
      />
      <ScoreRow
        n="02"
        label="Usefulness"
        question="Is the problem real, and would someone use this?"
        weight="1–5"
      />
      <ScoreRow
        n="03"
        label="Clarity"
        question="Can we understand the demo and why it matters?"
        weight="1–5"
      />
      <ScoreRow
        n="04"
        label="Ugly sweater"
        question="Show up in one? Bonus point."
        weight="+1"
      />
      <div
        style={{
          marginTop: 32,
          padding: '24px 32px',
          borderRadius: 14,
          background: accentWash,
          border: `1px solid ${accentSoft}`,
        }}
      >
        <p
          style={{
            fontFamily: mono,
            fontSize: 28,
            lineHeight: 1.4,
            margin: 0,
            color: 'var(--osd-text)',
            letterSpacing: '0.02em',
          }}
        >
          Total = Execution + Usefulness + Clarity (+1 sweater) · Max 16
        </p>
      </div>
      <p
        style={{
          fontSize: 26,
          color: muted,
          margin: '22px 0 0',
          lineHeight: 1.4,
        }}
      >
        Working focused tool ·{' '}
        <span style={{ color: 'var(--osd-text)' }}>4 + 4 + 5 + 1 = 14/16</span>
      </p>
      <p
        style={{
          fontFamily: mono,
          fontSize: 20,
          color: dim,
          margin: '18px 0 0',
          letterSpacing: '0.06em',
        }}
      >
        1 missing · 3 solid · 5 standout
      </p>
    </div>
    <Footer />
  </div>
);

const PROJECT_CHECKIN_URL = 'https://spacexai-checkin.vercel.app/project';

const PROJECT_CHECKIN_QR = [
  '0000000000000000000000000000000000000',
  '0000000000000000000000000000000000000',
  '0011111110000110001011111100111111100',
  '0010000010000110011010110000100000100',
  '0010111010110110100001011000101110100',
  '0010111010111000010010010010101110100',
  '0010111010110000111100101000101110100',
  '0010000010101010100111010110100000100',
  '0011111110101010101010101010111111100',
  '0000000000110100101001110100000000000',
  '0010111110010011100101001110111110000',
  '0010111100100001001111100100110111100',
  '0011001010111101110100101001101011000',
  '0001100000100111000110100111101111000',
  '0001100010001010111000111011011100000',
  '0010111101100110010110010010100011100',
  '0010011011100001111010110011111011000',
  '0011000100110100010000011001110110000',
  '0001110010001010011100001011011100100',
  '0010000100100001101011110101110110100',
  '0000100011100110011010010000111011000',
  '0000111000100010011000011010111110100',
  '0001101010111100010011010001001101100',
  '0010110101000100011100101100100010100',
  '0010011111000111100101010000010011000',
  '0010011100110101101011111111110011100',
  '0010010010111101100111000011111000100',
  '0000000000100010001111100010001010100',
  '0011111110001011010100101110101010000',
  '0010000010110011001111000110001110000',
  '0010111010101100011000111011111101100',
  '0010111010101101110110000011001100100',
  '0010111010100101011100111011110100000',
  '0010000010001100110010011001001110000',
  '0011111110111101011100001111010101000',
  '0000000000000000000000000000000000000',
  '0000000000000000000000000000000000000',
] as const;

const ScrambleQR = ({
  matrix,
  delay = 200,
  size = 520,
}: {
  matrix: readonly string[];
  delay?: number;
  size?: number;
}) => {
  const reduced = usePrefersReducedMotion();
  const n = matrix.length;
  const total = n * n;
  const [revealed, setRevealed] = useState(reduced ? total : 0);
  const [noise, setNoise] = useState<boolean[]>(() =>
    Array.from({ length: total }, () => Math.random() > 0.5),
  );

  useEffect(() => {
    if (reduced) {
      setRevealed(total);
      return;
    }
    setRevealed(0);
    let tick = 0;
    let interval: ReturnType<typeof setInterval> | undefined;
    const timeout = setTimeout(() => {
      interval = setInterval(() => {
        tick += 1;
        setNoise(Array.from({ length: total }, () => Math.random() > 0.45));
        setRevealed(Math.floor((tick / 22) * total));
        if (tick >= 22) {
          clearInterval(interval);
          setRevealed(total);
        }
      }, 28);
    }, delay);
    return () => {
      clearTimeout(timeout);
      if (interval) clearInterval(interval);
    };
  }, [delay, reduced, total]);

  const cell = size / n;

  return (
    <div
      role="img"
      aria-label={`QR code linking to ${PROJECT_CHECKIN_URL}`}
      style={{
        width: size,
        height: size,
        background: '#edecec',
        position: 'relative',
        borderRadius: 8,
        overflow: 'hidden',
      }}
    >
      {matrix.map((row, y) =>
        row.split('').map((bit, x) => {
          const idx = y * n + x;
          const locked = idx < revealed;
          const on = locked ? bit === '1' : noise[idx];
          return (
            <div
              key={`${x}-${y}`}
              style={{
                position: 'absolute',
                left: x * cell,
                top: y * cell,
                width: cell,
                height: cell,
                background: on ? '#14120b' : 'transparent',
              }}
            />
          );
        }),
      )}
    </div>
  );
};

const HelpRow = ({
  n,
  name,
  detail,
  logo,
  logoHeight,
  delayMs,
}: {
  n: string;
  name: string;
  detail: string;
  logo: string;
  logoHeight?: number;
  delayMs: number;
}) => {
  const reduced = usePrefersReducedMotion();
  const fade: CSSProperties = reduced
    ? {}
    : {
        animation: 'merryFadeUp 0.55s cubic-bezier(0,0,0.2,1) both',
        animationDelay: `${delayMs}ms`,
      };

  return (
    <div
      className="merry-fade"
      style={{
        display: 'grid',
        gridTemplateColumns: '100px 220px 1fr',
        gap: 28,
        alignItems: 'center',
        padding: '22px 0',
        borderBottom: `1px solid ${line}`,
        ...fade,
      }}
    >
      <span
        style={{
          fontFamily: mono,
          fontSize: 22,
          color: 'var(--osd-accent)',
          letterSpacing: '0.06em',
        }}
      >
        {n}
      </span>
      <div
        style={{
          height: 64,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'flex-start',
        }}
      >
        <img
          src={logo}
          alt=""
          aria-hidden
          style={{
            height: logoHeight ?? 40,
            width: 'auto',
            maxWidth: 200,
            objectFit: 'contain',
            display: 'block',
            background: 'transparent',
          }}
        />
      </div>
      <div>
        <div style={{ fontSize: 36, fontWeight: 700, lineHeight: 1.2 }}>
          {name}
        </div>
        <div
          style={{
            fontSize: 26,
            color: muted,
            marginTop: 6,
            lineHeight: 1.35,
          }}
        >
          {detail}
        </div>
      </div>
    </div>
  );
};

const AskForHelp: Page = () => {
  const reduced = usePrefersReducedMotion();
  const fade = (delayMs: number): CSSProperties =>
    reduced
      ? {}
      : {
          animation: 'merryFadeUp 0.55s cubic-bezier(0,0,0.2,1) both',
          animationDelay: `${delayMs}ms`,
        };

  return (
    <div
      style={{
        ...canvas,
        padding: pad,
        display: 'flex',
        flexDirection: 'column',
        boxSizing: 'border-box',
      }}
    >
      <Corners inset={14} />
      <Eyebrow>support</Eyebrow>
      <h2
        style={{
          fontFamily: 'var(--osd-font-display)',
          fontSize: 58,
          fontWeight: 800,
          margin: '12px 0 16px',
          lineHeight: 1.05,
        }}
      >
        <ScrambleText text="Ask for help" delay={160} />
      </h2>
      <p
        style={{
          fontSize: 30,
          color: muted,
          margin: '0 0 28px',
          maxWidth: 1400,
          lineHeight: 1.4,
          ...fade(420),
        }}
      >
        Partners on the floor — tap them when you get stuck or want a second look.
      </p>
      <div style={{ flex: 1, maxWidth: 1680, minHeight: 0 }}>
        <HelpRow
          n="01"
          name="Katka Kolarova"
          detail="Presentation polishment"
          logo={logoMergit}
          logoHeight={44}
          delayMs={520}
        />
        <HelpRow
          n="02"
          name="IPFabric"
          detail="TBD"
          logo={logoIpfabric}
          logoHeight={28}
          delayMs={680}
        />
        <HelpRow
          n="03"
          name="BetterStack"
          detail="TBD"
          logo={logoBetterstack}
          logoHeight={26}
          delayMs={840}
        />
        <HelpRow
          n="04"
          name="SpaceXSi"
          detail="Crew"
          logo={logoSpacexai}
          logoHeight={44}
          delayMs={1000}
        />
      </div>
      <Footer />
    </div>
  );
};

const CheckIn: Page = () => {
  const reduced = usePrefersReducedMotion();
  const fade = (delayMs: number): CSSProperties =>
    reduced
      ? {}
      : {
          animation: 'merryFadeUp 0.55s cubic-bezier(0,0,0.2,1) both',
          animationDelay: `${delayMs}ms`,
        };

  return (
    <div
      style={{
        ...canvas,
        padding: pad,
        display: 'flex',
        flexDirection: 'column',
        boxSizing: 'border-box',
      }}
    >
      <Corners inset={14} />
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '1fr 620px',
          gap: 72,
          flex: 1,
          maxWidth: 1680,
          minHeight: 0,
          alignItems: 'center',
        }}
      >
        <div>
          <Eyebrow>submit</Eyebrow>
          <h2
            style={{
              fontFamily: 'var(--osd-font-display)',
              fontSize: 64,
              fontWeight: 800,
              margin: '16px 0 0',
              lineHeight: 1.05,
              letterSpacing: '-0.02em',
            }}
          >
            <ScrambleText text="Add your project" delay={200} />
            <br />
            <ScrambleText text="Scan to check in" delay={480} />
          </h2>
          <p
            style={{
              fontSize: 30,
              color: muted,
              marginTop: 36,
              lineHeight: 1.45,
              maxWidth: 720,
              ...fade(900),
            }}
          >
            One scan. Drop your project link for tonight.
            <br />
            <span
              style={{
                fontFamily: mono,
                fontSize: 24,
                color: 'var(--osd-text)',
                letterSpacing: '0.04em',
              }}
            >
              spacexai-checkin.vercel.app/project
            </span>
          </p>
        </div>
        <div
          style={{
            position: 'relative',
            background: panel,
            border: `1px solid ${line}`,
            borderRadius: 14,
            padding: 40,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            minHeight: 640,
            ...fade(400),
          }}
        >
          <Corners inset={14} color={accentSoft} />
          <div
            style={{
              padding: 18,
              borderRadius: 12,
              background: accentWash,
              border: `1px solid ${accentSoft}`,
            }}
          >
            <ScrambleQR matrix={PROJECT_CHECKIN_QR} delay={200} size={520} />
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default [
  Opening,
  CommunityUpdate,
  Agenda,
  Jury,
  Crew,
  Partners,
  Format,
  Scoring,
  AskForHelp,
  CheckIn,
] satisfies Page[];
