import type { Moto } from '../config';
import { formatPrecio } from '../lib/utils';
import { MotoArt } from './MotoArt';

export function MotoCard({ moto, onOpen }: { moto: Moto; onOpen: (m: Moto) => void }) {
  return (
    <button
      onClick={() => onOpen(moto)}
      className="group text-left rounded-2xl bg-[var(--sup)] border border-[var(--borde)] overflow-hidden active:scale-[0.98] transition-transform"
    >
      <div className="relative aspect-[16/10] bg-gradient-to-b from-[#1c1c20] to-[#0e0e10]">
        {moto.imagen ? (
          <img src={moto.imagen} alt={`${moto.marca} ${moto.modelo}`} loading="lazy" className="w-full h-full object-cover" />
        ) : (
          <MotoArt categoria={moto.categoria} className="w-full h-full p-3 group-hover:scale-105 transition-transform duration-500" />
        )}
        {moto.etiqueta && (
          <span className="absolute top-2.5 left-2.5 text-[10px] font-bold uppercase tracking-wider bg-[var(--acento)] text-white px-2 py-1 rounded-full">
            {moto.etiqueta}
          </span>
        )}
        <span className="absolute top-2.5 right-2.5 text-[10px] font-semibold bg-black/60 backdrop-blur px-2 py-1 rounded-full">
          0 km · {moto.anio}
        </span>
      </div>
      <div className="p-3.5">
        <div className="text-[11px] uppercase tracking-widest text-[var(--suave)]">{moto.marca} · {moto.categoria}</div>
        <div className="text-lg font-extrabold leading-tight mt-0.5">{moto.modelo}</div>
        <div className="flex items-end justify-between mt-2">
          <div className={`font-bold ${moto.precio === null ? 'text-[var(--suave)] text-sm' : 'text-base'}`}>{formatPrecio(moto)}</div>
          <div className="text-xs text-[var(--suave)]">{moto.cc} cc</div>
        </div>
      </div>
    </button>
  );
}
