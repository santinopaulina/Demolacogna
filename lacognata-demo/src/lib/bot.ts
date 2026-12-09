import { config, type Moto } from '../config';
import { formatPrecio, nombreMoto } from './utils';

export type Intent = 'financiacion' | 'requisitos' | 'usados' | 'horarios' | 'ubicacion' | 'modelos' | 'vendedor';

const normalizar = (s: string) => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');

const reglas: [Intent, RegExp][] = [
  ['vendedor', /(vendedor|asesor|humano|persona|llam|comprar|la quiero|reserv)/],
  ['requisitos', /(requisit|papel|document|necesito para|piden|dni|recibo)/],
  ['financiacion', /(financ|cuota|credito|prendario|tarjeta|anticipo|plan)/],
  ['usados', /(usad|permut|entrego mi|parte de pago|tomas|toman)/],
  ['horarios', /(horario|hora|abren|cierran|abierto|sabado|domingo)/],
  ['ubicacion', /(donde|direcc|ubicac|local|sucursal|llegar|mapa)/],
  ['modelos', /(modelo|catalogo|que motos|tienen motos|stock|precio|cuanto)/],
];

export function detectarMoto(texto: string): Moto | undefined {
  const t = normalizar(texto).replace(/[\s-]/g, '');
  return config.catalogo.find((m) => t.includes(normalizar(m.modelo).replace(/[\s-]/g, '')));
}

export function detectarIntent(texto: string): Intent | null {
  const t = normalizar(texto);
  for (const [intent, re] of reglas) if (re.test(t)) return intent;
  return null;
}

export function respuestaMoto(m: Moto): string {
  const precio = m.precio === null ? 'el precio te lo confirma un asesor' : `está a ${formatPrecio(m)}`;
  return `La ${nombreMoto(m)} (${m.cc} cc) ${precio}${m.etiqueta ? ` · ${m.etiqueta}` : ''}. ¿Querés que te pase con un vendedor para reservarla o ver financiación?`;
}

export function respuestaModelos(): string {
  const lista = config.catalogo.slice(0, 6).map((m) => `• ${m.marca} ${m.modelo} — ${formatPrecio(m)}`).join('\n');
  return `Estos son algunos modelos 0 km disponibles:\n${lista}\n\nEscribime el modelo que te interesa y te doy más info.`;
}
