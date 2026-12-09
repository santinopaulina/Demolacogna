import { useEffect, useRef, useState } from 'react';
import { Send, X, CheckCheck, MessageCircle } from 'lucide-react';
import { config, type Moto } from '../config';
import { detectarIntent, detectarMoto, respuestaModelos, respuestaMoto, type Intent } from '../lib/bot';
import { nombreMoto, waLink } from '../lib/utils';

type Msg = { de: 'bot' | 'yo'; texto: string; hora: string; link?: string };
type Paso = null | 'nombre' | 'moto' | 'pago';

const hora = () => new Date().toLocaleTimeString('es-AR', { hour: '2-digit', minute: '2-digit', hour12: false });

const chips: { label: string; intent: Intent }[] = [
  { label: '💳 Financiación', intent: 'financiacion' },
  { label: '📄 Requisitos', intent: 'requisitos' },
  { label: '🏍️ Tomás mi usada?', intent: 'usados' },
  { label: '📋 Ver modelos', intent: 'modelos' },
  { label: '🕘 Horarios', intent: 'horarios' },
  { label: '📍 Ubicación', intent: 'ubicacion' },
  { label: '👤 Hablar con vendedor', intent: 'vendedor' },
];

export function ChatWidget({ open, setOpen, motoContexto }: { open: boolean; setOpen: (v: boolean) => void; motoContexto: Moto | null }) {
  const { bot } = config;
  const [msgs, setMsgs] = useState<Msg[]>([{ de: 'bot', texto: bot.saludo, hora: hora() }]);
  const [input, setInput] = useState('');
  const [escribiendo, setEscribiendo] = useState(false);
  const [paso, setPaso] = useState<Paso>(null);
  const lead = useRef<{ nombre?: string; moto?: string; pago?: string }>({});
  const fin = useRef<HTMLDivElement>(null);
  const ultimaMoto = useRef<string | null>(null);

  useEffect(() => { fin.current?.scrollIntoView({ behavior: 'smooth' }); }, [msgs, escribiendo, open]);

  // Si el usuario abre el chat desde una moto, el bot arranca con contexto
  useEffect(() => {
    if (open && motoContexto && ultimaMoto.current !== motoContexto.id) {
      ultimaMoto.current = motoContexto.id;
      lead.current.moto = nombreMoto(motoContexto);
      responder(respuestaMoto(motoContexto));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, motoContexto]);

  const responder = (texto: string, link?: string) => {
    setEscribiendo(true);
    const delay = Math.min(1400, 500 + texto.length * 6);
    setTimeout(() => {
      setEscribiendo(false);
      setMsgs((p) => [...p, { de: 'bot', texto, hora: hora(), link }]);
    }, delay);
  };

  const iniciarDerivacion = () => {
    setPaso('nombre');
    responder('¡Perfecto! Te paso con un vendedor 🙌. Antes, ¿cómo es tu nombre?');
  };

  const manejarIntent = (intent: Intent) => {
    switch (intent) {
      case 'vendedor': return iniciarDerivacion();
      case 'modelos': return responder(respuestaModelos());
      default: return responder(bot.respuestas[intent]);
    }
  };

  const enviar = (texto: string, intentForzado?: Intent) => {
    const t = texto.trim();
    if (!t) return;
    setMsgs((p) => [...p, { de: 'yo', texto: t, hora: hora() }]);
    setInput('');

    // Flujo de calificación del lead
    if (paso === 'nombre') {
      lead.current.nombre = t;
      if (lead.current.moto) {
        setPaso('pago');
        return responder(`Gracias ${t}. ¿Cómo pensás pagar la ${lead.current.moto}? (Contado / Financiado / Entregando mi usada)`);
      }
      setPaso('moto');
      return responder(`Gracias ${t}. ¿Qué moto te interesa?`);
    }
    if (paso === 'moto') {
      const m = detectarMoto(t);
      lead.current.moto = m ? nombreMoto(m) : t;
      setPaso('pago');
      return responder('Genial. ¿Cómo pensás pagar? (Contado / Financiado / Entregando mi usada)');
    }
    if (paso === 'pago') {
      lead.current.pago = t;
      setPaso(null);
      const { nombre, moto, pago } = lead.current;
      const resumen = `Hola! Soy ${nombre}. Me interesa la ${moto}. Forma de pago: ${pago}. (Consulta desde el asistente web)`;
      return responder(`Listo ✅. Un vendedor ya tiene tu consulta:\n\n👤 ${nombre}\n🏍️ ${moto}\n💳 ${pago}\n\nTocá el botón para continuar por WhatsApp.`, waLink(resumen));
    }

    const moto = detectarMoto(t);
    if (moto) {
      lead.current.moto = nombreMoto(moto);
      return responder(respuestaMoto(moto));
    }
    const intent = intentForzado ?? detectarIntent(t);
    if (/^(si|sí|dale|ok|de una|bueno)\b/i.test(t) && lead.current.moto) return iniciarDerivacion();
    if (intent) return manejarIntent(intent);
    return responder(bot.respuestas.fallback);
  };

  return (
    <>
      {!open && (
        <button onClick={() => setOpen(true)} aria-label="Abrir chat"
          className="fixed bottom-5 right-5 z-40 h-16 w-16 rounded-full bg-[#25D366] text-black shadow-[0_10px_30px_rgba(37,211,102,0.45)] grid place-items-center active:scale-95 transition">
          <MessageCircle size={30} />
          <span className="absolute -top-1 -right-1 h-5 w-5 rounded-full bg-red-500 text-[11px] font-bold text-white grid place-items-center">1</span>
        </button>
      )}

      {open && (
        <div className="fixed inset-0 sm:inset-auto sm:bottom-5 sm:right-5 z-[60] sm:w-[380px] sm:h-[620px] flex flex-col sm:rounded-3xl overflow-hidden shadow-2xl border border-[var(--borde)] animate-up bg-[#0B141A]">
          {/* header estilo WhatsApp */}
          <div className="flex items-center gap-3 px-4 py-3 bg-[#1F2C34] pt-[max(0.75rem,env(safe-area-inset-top))]">
            <div className="h-10 w-10 rounded-full bg-white text-black grid place-items-center font-black text-sm">
              {config.negocio.nombre.charAt(0)}
            </div>
            <div className="flex-1 min-w-0">
              <div className="font-semibold truncate">{bot.nombre}</div>
              <div className="text-xs text-[#25D366]">{escribiendo ? 'escribiendo…' : 'en línea · responde al instante'}</div>
            </div>
            <button onClick={() => setOpen(false)} aria-label="Cerrar chat" className="p-2 rounded-full hover:bg-white/10"><X size={20} /></button>
          </div>

          {/* mensajes */}
          <div className="flex-1 overflow-y-auto px-3 py-4 space-y-2 chat-bg">
            {msgs.map((m, i) => (
              <div key={i} className={`flex ${m.de === 'yo' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[85%] rounded-xl px-3 py-2 text-[14.5px] leading-snug whitespace-pre-line shadow ${m.de === 'yo' ? 'bg-[#005C4B] rounded-tr-sm' : 'bg-[#1F2C34] rounded-tl-sm'}`}>
                  {m.texto}
                  {m.link && (
                    <a href={m.link} target="_blank" rel="noreferrer"
                      className="mt-2 flex items-center justify-center gap-2 rounded-lg bg-[#25D366] text-black font-bold py-2.5">
                      <MessageCircle size={16} /> Continuar con un vendedor
                    </a>
                  )}
                  <div className="text-[10px] text-white/50 text-right mt-1 flex items-center justify-end gap-1">
                    {m.hora} {m.de === 'yo' && <CheckCheck size={13} className="text-[#53BDEB]" />}
                  </div>
                </div>
              </div>
            ))}
            {escribiendo && (
              <div className="flex justify-start">
                <div className="bg-[#1F2C34] rounded-xl rounded-tl-sm px-4 py-3 flex gap-1">
                  {[0, 1, 2].map((d) => <span key={d} className="h-2 w-2 rounded-full bg-white/60 animate-bounce" style={{ animationDelay: `${d * 0.15}s` }} />)}
                </div>
              </div>
            )}
            <div ref={fin} />
          </div>

          {/* chips de respuesta rápida */}
          {paso === null && (
            <div className="flex gap-2 overflow-x-auto px-3 py-2 bg-[#0B141A] no-scrollbar">
              {chips.map((c) => (
                <button key={c.label} onClick={() => enviar(c.label.replace(/^\S+\s/, ''), c.intent)}
                  className="shrink-0 text-xs px-3 py-1.5 rounded-full border border-[#25D366]/50 text-[#25D366]">
                  {c.label}
                </button>
              ))}
            </div>
          )}
          {paso === 'pago' && (
            <div className="flex gap-2 px-3 py-2 bg-[#0B141A]">
              {['Contado', 'Financiado', 'Entregando mi usada'].map((p) => (
                <button key={p} onClick={() => enviar(p)} className="shrink-0 text-xs px-3 py-1.5 rounded-full border border-[#25D366]/50 text-[#25D366]">{p}</button>
              ))}
            </div>
          )}

          <form onSubmit={(e) => { e.preventDefault(); enviar(input); }}
            className="flex items-center gap-2 px-3 py-2.5 bg-[#1F2C34] pb-[max(0.625rem,env(safe-area-inset-bottom))]">
            <input value={input} onChange={(e) => setInput(e.target.value)} placeholder="Escribí tu consulta…"
              className="flex-1 bg-[#2A3942] rounded-full px-4 py-2.5 text-[16px] outline-none placeholder:text-white/40" />
            <button type="submit" aria-label="Enviar" className="h-11 w-11 rounded-full bg-[#00A884] grid place-items-center"><Send size={18} /></button>
          </form>
        </div>
      )}
    </>
  );
}
