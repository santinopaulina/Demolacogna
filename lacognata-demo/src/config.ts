// ============================================================
//  CONFIG CENTRAL DEL CLIENTE
//  Para clonar la demo para otro comercio, editá SOLO este archivo
//  (y reemplazá /public/logo.png si el cliente tiene logo en imagen).
// ============================================================

export type Categoria = 'Naked' | 'Adventure' | 'Custom' | 'Cross' | 'Scooter' | 'Touring';

export interface Moto {
  id: string;
  marca: string;
  modelo: string;
  anio: number;
  categoria: Categoria;
  cc: number;
  /** Precio numérico. null = "Consultar precio" */
  precio: number | null;
  moneda: 'ARS' | 'USD';
  /** URL de foto real (Instagram/MercadoLibre del cliente). Vacío = ilustración automática */
  imagen: string;
  etiqueta?: string; // ej: "Entrega inmediata"
  destacada?: boolean;
}

export interface PlanCuotas {
  cuotas: number;
  /** Coeficiente total sobre el monto financiado (1.45 = se paga 45% más) */
  coeficiente: number;
}

export const config = {
  negocio: {
    nombre: 'LACOGNATA',
    subtitulo: 'MOTOS',
    slogan: 'Todas las marcas, todos los estilos, un solo lugar.',
    ciudad: 'Zárate',
    /** Si el cliente tiene logo en imagen, poné '/logo.png' (en /public). Vacío = logo tipográfico */
    logoUrl: '',
    instagram: 'https://www.instagram.com/lacognatamotos_',
    web: 'https://lacognatamotos.com.ar',
  },

  colores: {
    // Logo blanco y negro + azul institucional de su web (#1B3B84)
    fondo: '#0A0A0B',
    superficie: '#141416',
    borde: '#26262A',
    texto: '#FAFAFA',
    textoSuave: '#A1A1AA',
    acento: '#2F5BD3', // versión más luminosa del #1B3B84 para contraste en fondo oscuro
    acentoOscuro: '#1B3B84',
  },

  contacto: {
    whatsapp: '5493487642531', // formato internacional sin + ni espacios
    whatsappVisible: '+54 9 3487 64-2531',
    sucursales: [
      { nombre: 'Casa central', direccion: 'Av. Lavalle 1217, Zárate', maps: 'https://maps.google.com/?q=Av.+Lavalle+1217,+Zárate' },
      { nombre: 'Salón Benelli', direccion: 'Lavalle 1092, Zárate', maps: 'https://maps.google.com/?q=Lavalle+1092,+Zárate' },
    ],
    horarios: [
      { dias: 'Lunes a viernes', horas: '9 a 13 · 16 a 20 h' },
      { dias: 'Sábados', horas: '9 a 13 h' },
    ],
  },

  financiacion: {
    // ⚠️ COEFICIENTES DE EJEMPLO para la demo. Reemplazar por los reales del cliente.
    planes: [
      { cuotas: 6, coeficiente: 1.22 },
      { cuotas: 12, coeficiente: 1.48 },
      { cuotas: 18, coeficiente: 1.78 },
      { cuotas: 24, coeficiente: 2.1 },
    ] as PlanCuotas[],
    anticipos: [0, 20, 30, 50], // % de anticipo
    aviso:
      'Valores orientativos, sujetos a aprobación de la entidad. No incluyen patentamiento ni seguro.',
  },

  // Respuestas del bot. Editables por el cliente.
  bot: {
    nombre: 'Asistente Lacognata',
    saludo:
      '¡Hola! 👋 Soy el asistente virtual de Lacognata Motos. Te respondo al instante, las 24 hs. ¿En qué te ayudo?',
    respuestas: {
      financiacion:
        'Tenemos financiación con y sin anticipo 💳. Podés simular tu cuota en cualquier moto del catálogo tocando "Simular cuotas". Los valores son orientativos y dependen de la aprobación de la entidad.',
      requisitos:
        'Para financiar normalmente se pide:\n• DNI\n• Comprobante de ingresos (recibo de sueldo o monotributo)\n• Un servicio a tu nombre\nUn vendedor te confirma según el plan que elijas.',
      usados:
        'Sí, evaluamos tu usada como parte de pago 🏍️. Mandanos marca, modelo, año y kilómetros y un vendedor te pasa una cotización.',
      horarios:
        '🕘 Lunes a viernes de 9 a 13 y de 16 a 20 h.\n🕘 Sábados de 9 a 13 h.',
      ubicacion:
        '📍 Casa central: Av. Lavalle 1217, Zárate.\n📍 Salón Benelli: Lavalle 1092, Zárate.',
      fallback:
        'Buena pregunta. Te paso con un vendedor para que te responda con precisión. ¿Te parece?',
    },
  },

  // Catálogo. Fuente: publicaciones 0 km en Zárate (MercadoLibre, dic-2026).
  // ⚠️ Verificar precios con el cliente antes de mostrar.
  catalogo: [
    { id: 'yz250', marca: 'Yamaha', modelo: 'YZ 250', anio: 2027, categoria: 'Cross', cc: 250, precio: 13000, moneda: 'USD', imagen: '', etiqueta: 'Entrega inmediata', destacada: true },
    { id: 'yz125', marca: 'Yamaha', modelo: 'YZ 125', anio: 2027, categoria: 'Cross', cc: 125, precio: 11800, moneda: 'USD', imagen: '', etiqueta: 'Entrega inmediata', destacada: true },
    { id: 'b502c', marca: 'Benelli', modelo: '502C', anio: 2024, categoria: 'Custom', cc: 500, precio: 12300000, moneda: 'ARS', imagen: '', destacada: true },
    { id: 'b302s', marca: 'Benelli', modelo: '302S', anio: 2024, categoria: 'Naked', cc: 300, precio: 11600000, moneda: 'ARS', imagen: '', etiqueta: 'Mejor precio contado' },
    { id: 'btrk251', marca: 'Benelli', modelo: 'TRK 251', anio: 2024, categoria: 'Adventure', cc: 250, precio: 8040000, moneda: 'ARS', imagen: '', etiqueta: 'Mejor precio contado' },
    { id: 'btnt15', marca: 'Benelli', modelo: 'TNT 15', anio: 2024, categoria: 'Naked', cc: 150, precio: 3700000, moneda: 'ARS', imagen: '' },
    { id: 'mt1002', marca: 'Morbidelli', modelo: 'T1002VX', anio: 2025, categoria: 'Touring', cc: 1000, precio: null, moneda: 'ARS', imagen: '', etiqueta: 'Con bauleras' },
    { id: 'mt03', marca: 'Yamaha', modelo: 'MT-03', anio: 2026, categoria: 'Naked', cc: 321, precio: null, moneda: 'ARS', imagen: '' },
  ] as Moto[],
};

export type Config = typeof config;
