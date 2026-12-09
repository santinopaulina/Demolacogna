import { useEffect, useMemo, useState } from 'react';
import { X, MessageCircle, Calculator } from 'lucide-react';
import { config, type Moto } from '../config';
import { formatARS, formatPrecio, nombreMoto, waLink } from '../lib/utils';
import { MotoArt } from './MotoArt';

export function MotoSheet({ moto, onClose, onAskBot }: { moto: Moto | null; onClose: () => void; onAskBot: (m: Moto) => void }) {
  const { planes, anticipos, aviso } = config.financiacion;
  const [anticipo, setAnticipo] = useState(anticipos[0]);
  const [plan, setPlan] = useState(planes[1] ?? planes[0]);

  useEffect(() => {
    document.body.style.overflow = moto ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [moto]);

  const simulable = moto?.precio != null && moto.moneda === 'ARS';
  const cuota = useMemo(() => {
    if (!moto || !simulable) return 0;
    const financiado = moto.precio! * (1 - anticipo / 100);
    return (financiado * plan.coeficiente) / plan.cuotas;
  }, [moto, simulable, anticipo, plan]);

  if (!moto) return null;

  const mensaje = simulable
    ? `Hola! Vi la ${nombreMoto(moto)} en su catálogo web. Me interesa financiarla con ${anticipo}% de anticipo en ${plan.cuotas} cuotas (aprox. ${formatARS(cuota)}). ¿Me confirman?`
    : `Hola! Vi la ${nombreMoto(moto)} en su catálogo web. ¿Me pasan precio y opciones de pago?`;

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center">
      <div className="absolute inset-0 bg-black/70 backdrop-blur-sm animate-fade" onClick={onClose} />
      <div className="relative w-full sm:max-w-lg max-h-[92dvh] overflow-y-auto bg-[var(--sup)] border-t sm:border border-[var(--borde)] rounded-t-3xl sm:rounded-3xl animate-up">
        <div className="sticky top-0 z-10 flex justify-center pt-2.5 pb-1 bg-[var(--sup)] sm:hidden">
          <div className="w-10 h-1 rounded-full bg-[var(--borde)]" />
        </div>
        <button onClick={onClose} aria-label="Cerrar" className="absolute top-3 right-3 z-20 p-2 rounded-full bg-black/50">
          <X size={18} />
        </button>

        <div className="aspect-[16/10] bg-gradient-to-b from-[#1c1c20] to-[#0e0e10]">
          {moto.imagen ? (
            <img src={moto.imagen} alt={nombreMoto(moto)} className="w-full h-full object-cover" />
          ) : (
            <MotoArt categoria={moto.categoria} className="w-full h-full p-6" />
          )}
        </div>

        <div className="p-5 space-y-5">
          <div>
            <div className="text-xs uppercase tracking-widest text-[var(--suave)]">{moto.marca} · {moto.categoria}</div>
            <h3 className="text-3xl font-black mt-1">{moto.modelo}</h3>
            <div className="flex gap-2 mt-3 flex-wrap">
              {[`0 km`, `Modelo ${moto.anio}`, `${moto.cc} cc`, moto.etiqueta].filter(Boolean).map((t) => (
                <span key={t} className="text-xs px-2.5 py-1 rounded-full border border-[var(--borde)]">{t}</span>
              ))}
            </div>
            <div className="text-2xl font-extrabold mt-4">{formatPrecio(moto)}</div>
          </div>

          {simulable ? (
            <div className="rounded-2xl border border-[var(--borde)] p-4 space-y-4 bg-black/30">
              <div className="flex items-center gap-2 font-bold"><Calculator size={18} className="text-[var(--acento)]" /> Simulá tu cuota</div>
              <div>
                <div className="text-xs text-[var(--suave)] mb-2">Anticipo</div>
                <div className="grid grid-cols-4 gap-2">
                  {anticipos.map((a) => (
                    <button key={a} onClick={() => setAnticipo(a)}
                      className={`py-2 rounded-xl text-sm font-semibold border transition ${anticipo === a ? 'bg-[var(--acento)] border-[var(--acento)]' : 'border-[var(--borde)]'}`}>
                      {a === 0 ? 'Sin' : `${a}%`}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <div className="text-xs text-[var(--suave)] mb-2">Cuotas</div>
                <div className="grid grid-cols-4 gap-2">
                  {planes.map((p) => (
                    <button key={p.cuotas} onClick={() => setPlan(p)}
                      className={`py-2 rounded-xl text-sm font-semibold border transition ${plan.cuotas === p.cuotas ? 'bg-white text-black border-white' : 'border-[var(--borde)]'}`}>
                      {p.cuotas}
                    </button>
                  ))}
                </div>
              </div>
              <div className="flex items-end justify-between pt-1">
                <div className="text-sm text-[var(--suave)]">{anticipo > 0 ? `Anticipo ${formatARS(moto.precio! * anticipo / 100)} +` : 'Sin anticipo'}<br />{plan.cuotas} cuotas de</div>
                <div className="text-3xl font-black tabular-nums">{formatARS(cuota)}</div>
              </div>
              <p className="text-[11px] text-[var(--suave)] leading-snug">{aviso}</p>
            </div>
          ) : (
            <p className="text-sm text-[var(--suave)]">Consultá precio y planes de financiación para este modelo con un asesor.</p>
          )}

          <div className="grid gap-2.5 pb-[env(safe-area-inset-bottom)]">
            <a href={waLink(mensaje)} target="_blank" rel="noreferrer"
              className="flex items-center justify-center gap-2 py-4 rounded-2xl font-bold bg-[#25D366] text-black active:scale-[0.98] transition">
              <MessageCircle size={20} /> {simulable ? 'La quiero · Enviar por WhatsApp' : 'Consultar por WhatsApp'}
            </a>
            <button onClick={() => onAskBot(moto)} className="py-3.5 rounded-2xl font-semibold border border-[var(--borde)]">
              Preguntarle al asistente 24 hs
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
