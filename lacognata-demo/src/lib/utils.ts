import { config, type Moto } from '../config';

export const formatPrecio = (m: Pick<Moto, 'precio' | 'moneda'>) => {
  if (m.precio === null) return 'Consultar precio';
  const n = m.precio.toLocaleString('es-AR', { maximumFractionDigits: 0 });
  return m.moneda === 'USD' ? `US$ ${n}` : `$ ${n}`;
};

export const formatARS = (n: number) =>
  `$ ${Math.round(n).toLocaleString('es-AR', { maximumFractionDigits: 0 })}`;

export const waLink = (mensaje: string) =>
  `https://wa.me/${config.contacto.whatsapp}?text=${encodeURIComponent(mensaje)}`;

export const nombreMoto = (m: Moto) => `${m.marca} ${m.modelo} ${m.anio}`;
