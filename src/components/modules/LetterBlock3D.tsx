import { useId } from 'react';

export type LetterPalette = 'emerald' | 'sky' | 'amber' | 'rose' | 'indigo';

const PALETTES: Record<
  LetterPalette,
  {
    topStart: string;
    topEnd: string;
    depth: string;
    stroke: string;
    blockBg: string;
    blockEdge: string;
    blockBorder: string;
    subText: string;
  }
> = {
  emerald: {
    topStart: '#6ee7b7',
    topEnd: '#059669',
    depth: '#065f46',
    stroke: '#064e3b',
    blockBg: 'from-emerald-50 to-emerald-100',
    blockEdge: 'bg-emerald-300',
    blockBorder: 'border-emerald-300',
    subText: 'text-emerald-800',
  },
  sky: {
    topStart: '#7dd3fc',
    topEnd: '#0284c7',
    depth: '#075985',
    stroke: '#0c4a6e',
    blockBg: 'from-sky-50 to-sky-100',
    blockEdge: 'bg-sky-300',
    blockBorder: 'border-sky-300',
    subText: 'text-sky-800',
  },
  amber: {
    topStart: '#fde68a',
    topEnd: '#d97706',
    depth: '#92400e',
    stroke: '#78350f',
    blockBg: 'from-amber-50 to-amber-100',
    blockEdge: 'bg-amber-300',
    blockBorder: 'border-amber-300',
    subText: 'text-amber-900',
  },
  rose: {
    topStart: '#fda4af',
    topEnd: '#e11d48',
    depth: '#9f1239',
    stroke: '#881337',
    blockBg: 'from-rose-50 to-rose-100',
    blockEdge: 'bg-rose-300',
    blockBorder: 'border-rose-300',
    subText: 'text-rose-900',
  },
  indigo: {
    topStart: '#a5b4fc',
    topEnd: '#4f46e5',
    depth: '#312e81',
    stroke: '#1e1b4b',
    blockBg: 'from-indigo-50 to-indigo-100',
    blockEdge: 'bg-indigo-300',
    blockBorder: 'border-indigo-300',
    subText: 'text-indigo-900',
  },
};

export function pickLetterPalette(index: number, isVowel = false): LetterPalette {
  if (isVowel) return 'amber';
  const order: LetterPalette[] = ['emerald', 'sky', 'rose', 'indigo'];
  return order[index % order.length];
}

interface Letter3DArtworkProps {
  text: string;
  palette?: LetterPalette;
  size?: 'sm' | 'md' | 'lg';
  hopping?: boolean;
  delaySeconds?: number;
}

export function Letter3DArtwork({
  text,
  palette = 'emerald',
  size = 'lg',
  hopping = false,
  delaySeconds = 0,
}: Letter3DArtworkProps) {
  const gradId = useId().replace(/:/g, '');
  const p = PALETTES[palette];

  const isMultiChar = text.length > 1;
  const fontSize =
    size === 'lg'
      ? isMultiChar
        ? text.length >= 3
          ? 42
          : 54
        : 76
      : size === 'md'
        ? isMultiChar
          ? 34
          : 48
        : isMultiChar
          ? 28
          : 40;

  const boxSize =
    size === 'lg'
      ? 'h-28 w-28 sm:h-32 sm:w-32'
      : size === 'md'
        ? 'h-16 w-16'
        : 'h-11 w-11';

  return (
    <div
      className={`relative inline-flex items-center justify-center select-none ${boxSize} ${
        hopping ? 'animate-letter-hop' : size === 'lg' ? 'animate-letter-3d' : 'animate-letter-tile'
      }`}
      style={{ animationDelay: hopping ? '0s' : `${delaySeconds}s` }}
    >
      {/* 3D floating ground shadow */}
      {size === 'lg' && (
        <span
          aria-hidden="true"
          className="absolute -bottom-2 left-1/2 h-3 w-3/4 -translate-x-1/2 rounded-full bg-slate-900/15 blur-[3px]"
        />
      )}

      <svg viewBox="0 0 110 110" className="h-full w-full overflow-visible drop-shadow-sm" aria-hidden="true">
        <defs>
          <linearGradient id={`l3d-${gradId}`} x1="15%" y1="5%" x2="85%" y2="95%">
            <stop offset="0%" stopColor={p.topStart} />
            <stop offset="52%" stopColor={p.topEnd} />
            <stop offset="100%" stopColor={p.depth} />
          </linearGradient>
        </defs>

        {/* Extruded 3D thickness layers */}
        {[6, 5, 4, 3, 2, 1].map((offset) => (
          <text
            key={offset}
            x={55 + offset * 0.9}
            y={74 + offset * 1.15}
            textAnchor="middle"
            fontFamily="Outfit, Plus Jakarta Sans, sans-serif"
            fontWeight="800"
            fontSize={fontSize}
            fill={p.depth}
            stroke={p.stroke}
            strokeWidth="2.5"
            strokeLinejoin="round"
          >
            {text}
          </text>
        ))}

        {/* Front sculpted 3D letter face */}
        <text
          x="55"
          y="74"
          textAnchor="middle"
          fontFamily="Outfit, Plus Jakarta Sans, sans-serif"
          fontWeight="800"
          fontSize={fontSize}
          fill={`url(#l3d-${gradId})`}
          stroke={p.stroke}
          strokeWidth="2"
          strokeLinejoin="round"
        >
          {text}
        </text>

        {/* Subtle glossy rim light */}
        <text
          x="54"
          y="72.5"
          textAnchor="middle"
          fontFamily="Outfit, Plus Jakarta Sans, sans-serif"
          fontWeight="800"
          fontSize={fontSize}
          fill="none"
          stroke="#ffffff"
          strokeOpacity="0.45"
          strokeWidth="1.2"
          strokeLinejoin="round"
        >
          {text}
        </text>
      </svg>
    </div>
  );
}

interface LetterBlockButtonProps {
  letter: string;
  subLabel?: string;
  palette: LetterPalette;
  selected?: boolean;
  disabled?: boolean;
  delaySeconds?: number;
  onClick: () => void;
  ariaLabel?: string;
}

export function LetterBlockButton({
  letter,
  subLabel,
  palette,
  selected = false,
  disabled = false,
  delaySeconds = 0,
  onClick,
  ariaLabel,
}: LetterBlockButtonProps) {
  const p = PALETTES[palette];

  return (
    <button
      type="button"
      disabled={disabled}
      onClick={onClick}
      aria-label={ariaLabel ?? `Huruf ${letter}`}
      className={`group relative flex min-h-[70px] flex-col items-center justify-center rounded-2xl border bg-gradient-to-b p-1.5 transition-transform active:translate-y-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600 ${
        selected
          ? 'border-emerald-600 from-emerald-100 to-emerald-200 ring-2 ring-emerald-500/40 shadow-[0_6px_0_0_#059669]'
          : `${p.blockBorder} ${p.blockBg} shadow-[0_5px_0_0_rgba(100,116,139,0.28)] hover:-translate-y-0.5`
      } ${disabled ? 'cursor-default opacity-90' : 'cursor-pointer'}`}
    >
      <Letter3DArtwork
        text={letter}
        palette={selected ? 'emerald' : palette}
        size="sm"
        delaySeconds={delaySeconds}
      />
      {subLabel && (
        <span className={`-mt-1 text-[11px] font-bold ${p.subText}`}>
          {subLabel}
        </span>
      )}
    </button>
  );
}
