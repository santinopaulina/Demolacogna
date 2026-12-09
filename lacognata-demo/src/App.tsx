import { useMemo, useState, type CSSProperties } from 'react';
import { Search, MapPin, Clock, ChevronRight, ShieldCheck, Repeat, CreditCard, Zap } from 'lucide-react';
import { config, type Categoria, type Moto } from './config';
import { Logo } from './components/Logo';
import { MotoCard } from './components/MotoCard';
import { MotoSheet } from './components/MotoSheet';
import { ChatWidget } from './components/ChatWidget';
import { MotoArt } from './components/MotoArt';
import { waLink } from './lib/utils';

type Orden = 'destacadas' | 'menor' | 'mayor';

export default function App() {
  const { colores: c, negocio, contacto, catalogo } = config;
  const [cat, setCat] = useState<Categoria | 'Todas'>('Todas');
  const [marca, setMarca] = useState<string>('Todas');
  const [q, setQ] = useState('');
  const [orden, setOrden] = useState<Orden>('destacadas');
  const [sel, setSel] = useState<Moto | null>(null);
  const [chatOpen, setChatOpen] = useState(false);
  const [motoChat, setMotoChat] = useState<Moto | null>(null);

  const categorias = useMemo(() => ['Todas', ...new Set(catalogo.map((m) => m.categoria))] as (Categoria | 'Todas')[], [catalogo]);
  const marcas = useMemo(() => ['Todas', ...new Set(catalogo.map((m) => m.marca))], [catalogo]);

  const lista = useMemo(() => {
    const t = q.toLowerCase().trim();
    const r = catalogo.filter((m) =>
      (cat === 'Todas' || m.categoria === cat) &&
      (marca === 'Todas' || m.marca === marca) &&
      (!t || `${m.marca} ${m.modelo} ${m.categoria}`.toLowerCase().includes(t)));
    // Para ordenar por precio, los USD y "consultar" van al final
    const valor = (m: Moto) => (m.precio === null || m.moneda === 'USD' ? Infinity : m.precio);
    if (orden === 'menor') return [...r].sort((a, b) => valor(a) - valor(b));
    if (orden === 'mayor') return [...r].sort((a, b) => (valor(b) === Infinity ? -1 : valor(b)) - (valor(a) === Infinity ? -1 : valor(a)));
    return [...r].sort((a, b) => Number(!!b.destacada) - Number(!!a.destacada));
  }, [catalogo, cat, marca, q, orden]);

  const vars = {
    '--fondo': c.fondo, '--sup': c.superficie, '--borde': c.borde, '--texto': c.texto,
    '--suave': c.textoSuave, '--acento': c.acento, '--acento-osc': c.acentoOscuro,
  } as CSSProperties;

  const abrirBot = (m: Moto) => { setSel(null); setMotoChat(m); setChatOpen(true); };

  return (
    <div style={vars} className="min-h-dvh bg-[var(--fondo)] text-[var(--texto)] antialiased">
      {/* HEADER */}
      <header className="sticky top-0 z-30 backdrop-blur-xl bg-[var(--fondo)]/80 border-b border-[var(--borde)]">
        <div className="max-w-6xl mx-auto flex items-center justify-between px-4 h-16">
          <Logo />
          <a href={waLink('Hola! Quiero hacer una consulta.')} target="_blank" rel="noreferrer"
            className="text-sm font-semibold px-4 py-2 rounded-full bg-white text-black active:scale-95 transition">
            Contactar
          </a>
        </div>
      </header>

      {/* HERO */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,var(--acento-osc),transparent_65%)] opacity-70" />
        <div className="relative max-w-6xl mx-auto px-4 pt-10 pb-8 md:grid md:grid-cols-2 md:items-center md:gap-8 md:py-20">
          <div>
            <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-widest px-3 py-1 rounded-full border border-white/15 bg-white/5">
              <Zap size={12} className="text-[var(--acento)]" /> {negocio.ciudad} · 0 km
            </span>
            <h1 className="mt-4 text-[2.6rem] leading-[1.02] md:text-6xl font-black tracking-tight">
              Tu próxima moto,<br /><span className="text-[var(--acento)]">a un toque.</span>
            </h1>
            <p className="mt-4 text-[var(--suave)] text-base md:text-lg max-w-md">{negocio.slogan} Elegí, simulá tu cuota y reservá por WhatsApp.</p>
            <div className="mt-6 flex gap-3">
              <a href="#catalogo" className="flex-1 md:flex-none text-center px-6 py-3.5 rounded-2xl font-bold bg-[var(--acento)] active:scale-95 transition">Ver catálogo</a>
              <button onClick={() => { setMotoChat(null); setChatOpen(true); }} className="flex-1 md:flex-none px-6 py-3.5 rounded-2xl font-bold border border-white/20 active:scale-95 transition">
                Consultar 24 hs
              </button>
            </div>
          </div>
          <MotoArt categoria="Naked" className="w-full mt-6 md:mt-0 drop-shadow-2xl" />
        </div>

        {/* beneficios */}
        <div className="relative max-w-6xl mx-auto px-4 pb-8 grid grid-cols-3 gap-2.5">
          {[
            { i: CreditCard, t: 'Financiación', s: 'Con o sin anticipo' },
            { i: Repeat, t: 'Tu usada', s: 'Como parte de pago' },
            { i: ShieldCheck, t: '0 km', s: 'Todas las marcas' },
          ].map(({ i: Icon, t, s }) => (
            <div key={t} className="rounded-2xl border border-[var(--borde)] bg-[var(--sup)]/70 p-3">
              <Icon size={20} className="text-[var(--acento)]" />
              <div className="font-bold text-sm mt-2">{t}</div>
              <div className="text-[11px] text-[var(--suave)] leading-tight">{s}</div>
            </div>
          ))}
        </div>
      </section>

      {/* CATÁLOGO */}
      <main id="catalogo" className="max-w-6xl mx-auto px-4 pb-10 scroll-mt-20">
        <div className="flex items-end justify-between mb-4">
          <h2 className="text-2xl font-black">Catálogo</h2>
          <span className="text-sm text-[var(--suave)]">{lista.length} modelos</span>
        </div>

        <div className="sticky top-16 z-20 -mx-4 px-4 pt-2 pb-3 bg-[var(--fondo)]/90 backdrop-blur-xl space-y-2.5">
          <div className="flex gap-2">
            <label className="flex-1 flex items-center gap-2 rounded-xl bg-[var(--sup)] border border-[var(--borde)] px-3">
              <Search size={18} className="text-[var(--suave)]" />
              <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Buscar modelo o marca"
                className="w-full bg-transparent py-3 outline-none text-[16px] placeholder:text-[var(--suave)]" />
            </label>
            <select value={orden} onChange={(e) => setOrden(e.target.value as Orden)}
              className="rounded-xl bg-[var(--sup)] border border-[var(--borde)] px-2 text-sm outline-none">
              <option value="destacadas">Destacadas</option>
              <option value="menor">Menor precio</option>
              <option value="mayor">Mayor precio</option>
            </select>
          </div>
          <div className="flex gap-2 overflow-x-auto no-scrollbar">
            {categorias.map((k) => (
              <button key={k} onClick={() => setCat(k)}
                className={`shrink-0 px-4 py-2 rounded-full text-sm font-semibold border transition ${cat === k ? 'bg-white text-black border-white' : 'border-[var(--borde)] text-[var(--suave)]'}`}>
                {k}
              </button>
            ))}
          </div>
          <div className="flex gap-2 overflow-x-auto no-scrollbar">
            {marcas.map((k) => (
              <button key={k} onClick={() => setMarca(k)}
                className={`shrink-0 px-3 py-1.5 rounded-full text-xs font-semibold border transition ${marca === k ? 'bg-[var(--acento)] border-[var(--acento)]' : 'border-[var(--borde)] text-[var(--suave)]'}`}>
                {k === 'Todas' ? 'Todas las marcas' : k}
              </button>
            ))}
          </div>
        </div>

        {lista.length ? (
          <div className="grid grid-cols-1 min-[420px]:grid-cols-2 lg:grid-cols-4 gap-3 mt-2">
            {lista.map((m) => <MotoCard key={m.id} moto={m} onOpen={setSel} />)}
          </div>
        ) : (
          <div className="text-center py-16 text-[var(--suave)]">
            No encontramos ese modelo.
            <button onClick={() => { setMotoChat(null); setChatOpen(true); }} className="block mx-auto mt-3 text-[var(--acento)] font-semibold">Preguntale al asistente →</button>
          </div>
        )}
      </main>

      {/* USADA / CTA */}
      <section className="max-w-6xl mx-auto px-4 pb-10">
        <a href={waLink('Hola! Quiero cotizar mi moto usada como parte de pago. Marca/modelo/año/km: ')} target="_blank" rel="noreferrer"
          className="flex items-center justify-between gap-4 rounded-3xl p-5 bg-gradient-to-br from-[var(--acento-osc)] to-[var(--sup)] border border-[var(--borde)]">
          <div>
            <div className="text-xs uppercase tracking-widest text-white/70">Plan canje</div>
            <div className="text-xl font-black mt-1">¿Tenés una moto? Usala como parte de pago.</div>
            <div className="text-sm text-white/70 mt-1">Cotizala en minutos por WhatsApp.</div>
          </div>
          <ChevronRight className="shrink-0" />
        </a>
      </section>

      {/* SUCURSALES */}
      <section className="max-w-6xl mx-auto px-4 pb-28">
        <h2 className="text-2xl font-black mb-4">Visitanos</h2>
        <div className="grid md:grid-cols-2 gap-3">
          {contacto.sucursales.map((s) => (
            <a key={s.nombre} href={s.maps} target="_blank" rel="noreferrer"
              className="flex items-center gap-3 rounded-2xl border border-[var(--borde)] bg-[var(--sup)] p-4">
              <div className="h-11 w-11 rounded-xl bg-[var(--acento)]/15 grid place-items-center"><MapPin className="text-[var(--acento)]" size={20} /></div>
              <div className="flex-1">
                <div className="font-bold">{s.nombre}</div>
                <div className="text-sm text-[var(--suave)]">{s.direccion}</div>
              </div>
              <ChevronRight size={18} className="text-[var(--suave)]" />
            </a>
          ))}
          <div className="rounded-2xl border border-[var(--borde)] bg-[var(--sup)] p-4 md:col-span-2">
            <div className="flex items-center gap-2 font-bold mb-2"><Clock size={18} className="text-[var(--acento)]" /> Horarios</div>
            {contacto.horarios.map((h) => (
              <div key={h.dias} className="flex justify-between text-sm py-1"><span className="text-[var(--suave)]">{h.dias}</span><span className="font-semibold">{h.horas}</span></div>
            ))}
          </div>
        </div>

        <footer className="mt-10 pt-6 border-t border-[var(--borde)] flex items-center justify-between">
          <Logo />
          <a href={negocio.instagram} target="_blank" rel="noreferrer" aria-label="Instagram" className="p-2.5 rounded-full border border-[var(--borde)]"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="1" fill="currentColor" /></svg></a>
        </footer>
        <p className="text-[11px] text-[var(--suave)] mt-4">{config.financiacion.aviso} WhatsApp {contacto.whatsappVisible}</p>
      </section>

      <MotoSheet moto={sel} onClose={() => setSel(null)} onAskBot={abrirBot} />
      <ChatWidget open={chatOpen} setOpen={setChatOpen} motoContexto={motoChat} />
    </div>
  );
}
