import { config } from '../config';

export function Logo({ size = 'md' }: { size?: 'md' | 'lg' }) {
  const { nombre, subtitulo, logoUrl } = config.negocio;
  if (logoUrl) {
    return <img src={logoUrl} alt={`${nombre} ${subtitulo}`} className={size === 'lg' ? 'h-14' : 'h-8'} />;
  }
  return (
    <div className="leading-none select-none">
      <div className={`font-black tracking-[0.18em] ${size === 'lg' ? 'text-3xl' : 'text-lg'}`}>{nombre}</div>
      <div className={`font-medium tracking-[0.55em] text-[var(--suave)] ${size === 'lg' ? 'text-xs mt-1' : 'text-[9px] mt-0.5'}`}>
        {subtitulo}
      </div>
    </div>
  );
}
