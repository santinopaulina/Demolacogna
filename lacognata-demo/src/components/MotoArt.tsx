import type { Categoria } from '../config';
import { config } from '../config';

/** Ilustración vectorial por categoría: se usa cuando la moto no tiene foto cargada. */
export function MotoArt({ categoria, className = '' }: { categoria: Categoria; className?: string }) {
  const c = config.colores;
  const stroke = c.texto;
  const wheelR = categoria === 'Scooter' ? 26 : categoria === 'Cross' ? 38 : 34;
  const wy = 132;
  const rx = categoria === 'Custom' ? 250 : 238;
  const fx = categoria === 'Custom' ? 68 : 82;

  const cuerpo: Record<Categoria, string> = {
    Naked: 'M118 98 L150 72 L200 70 L222 84 L196 104 L140 108 Z',
    Adventure: 'M112 96 L146 66 L202 64 L226 82 L198 104 L136 108 Z',
    Custom: 'M108 106 L140 84 L196 84 L214 96 L190 110 L130 112 Z',
    Cross: 'M120 92 L152 70 L196 68 L218 80 L196 96 L142 100 Z',
    Scooter: 'M118 112 L136 80 L170 108 L222 100 L238 116 L130 120 Z',
    Touring: 'M104 94 L142 62 L206 60 L232 80 L204 106 L132 110 Z',
  };

  return (
    <svg viewBox="0 0 320 180" className={className} aria-hidden="true">
      <defs>
        <radialGradient id={`glow-${categoria}`} cx="50%" cy="70%" r="60%">
          <stop offset="0%" stopColor={c.acento} stopOpacity="0.55" />
          <stop offset="100%" stopColor={c.acento} stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`body-${categoria}`} x1="0" x2="1">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="100%" stopColor="#9CA3AF" />
        </linearGradient>
      </defs>
      <ellipse cx="160" cy="120" rx="150" ry="60" fill={`url(#glow-${categoria})`} />
      <ellipse cx="160" cy={wy + wheelR + 4} rx="120" ry="5" fill="#000" opacity="0.5" />
      {/* ruedas */}
      {[fx, rx].map((x) => (
        <g key={x}>
          <circle cx={x} cy={wy} r={wheelR} fill="none" stroke={stroke} strokeWidth="7" />
          <circle cx={x} cy={wy} r={wheelR - 11} fill="none" stroke={c.textoSuave} strokeWidth="2" strokeDasharray="4 5" />
          <circle cx={x} cy={wy} r="5" fill={c.acento} />
        </g>
      ))}
      {/* horquilla y basculante */}
      <line x1={fx} y1={wy} x2={categoria === 'Custom' ? 118 : 124} y2={categoria === 'Cross' ? 58 : 66} stroke={stroke} strokeWidth="5" strokeLinecap="round" />
      <line x1={rx} y1={wy} x2="176" y2="112" stroke={c.textoSuave} strokeWidth="6" strokeLinecap="round" />
      {/* motor */}
      {categoria !== 'Scooter' && <rect x="146" y="102" width="44" height="28" rx="6" fill="#3F3F46" stroke={c.textoSuave} strokeWidth="2" />}
      {/* cuerpo */}
      <path d={cuerpo[categoria]} fill={`url(#body-${categoria})`} stroke={stroke} strokeWidth="2" strokeLinejoin="round" />
      {/* franja de marca */}
      <path d={cuerpo[categoria]} fill="none" stroke={c.acento} strokeWidth="3" strokeDasharray="30 400" strokeDashoffset="-40" />
      {/* manubrio */}
      <line x1={categoria === 'Custom' ? 112 : 118} y1={categoria === 'Cross' ? 56 : 64} x2={categoria === 'Custom' ? 138 : 140} y2={categoria === 'Cross' ? 50 : 58} stroke={stroke} strokeWidth="5" strokeLinecap="round" />
      {/* parabrisas adventure / touring */}
      {(categoria === 'Adventure' || categoria === 'Touring') && (
        <path d="M122 64 L114 38 L134 44 Z" fill={c.acento} opacity="0.6" stroke={stroke} strokeWidth="1.5" />
      )}
      {/* guardabarros cross */}
      {categoria === 'Cross' && <path d={`M${fx - 26} ${wy - 46} Q${fx} ${wy - 58} ${fx + 28} ${wy - 44}`} fill="none" stroke={c.acento} strokeWidth="6" strokeLinecap="round" />}
      {/* bauleras touring */}
      {categoria === 'Touring' && <rect x="226" y="72" width="40" height="30" rx="6" fill="#27272A" stroke={c.textoSuave} strokeWidth="2" />}
      {/* faro */}
      <circle cx={categoria === 'Custom' ? 112 : 120} cy={categoria === 'Cross' ? 70 : 76} r="6" fill="#FDE68A" />
    </svg>
  );
}
