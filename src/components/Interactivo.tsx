'use client';
// Piezas interactivas elegidas por el dueño en el preview de detalles:
// C "Muestrario" (los modelos como muestras de tela) y las tarjetas de "Qué modelo va en cada cuarto".
import { useEffect, useRef, useState } from 'react';
import { productos, img } from '@/data/productos';


/** C · el muestrario: una muestra por modelo; la elegida llena la foto grande. */
export function Muestrario() {
  const [sel, setSel] = useState(productos[0].slug);
  const [saliendo, setSaliendo] = useState(false);
  const p = productos.find((x) => x.slug === sel)!;
  const f = img(p.foto);
  const elegir = (slug: string) => {
    if (slug === sel) return;
    setSaliendo(true);
    setTimeout(() => { setSel(slug); setSaliendo(false); }, 200);
  };
  return (
    <div className="grid grid--top muestrario">
      <div className="span-6">
        <div className="muestras" role="group" aria-label="Modelos">
          {productos.map((m) => {
            const fm = img(m.foto);
            return (
              <button key={m.slug} type="button" className="muestra" aria-pressed={sel === m.slug} onClick={() => elegir(m.slug)} onMouseEnter={() => elegir(m.slug)}>
                <span className="muestra__tela"><img src={fm.src.replace('.webp', '-640.webp')} alt="" loading="lazy" /></span>
                <span className="muestra__nombre">{m.nombre}</span>
                <span className="muestra__tipo">{m.categoria}</span>
              </button>
            );
          })}
        </div>
      </div>
      <div className="span-6 start-7 muestrario__vista">
        <div className={`frame frame--photo muestrario__foto${saliendo ? ' is-out' : ''}`}>
          <img className="frame__img" src={f.src} srcSet={f.srcSet} sizes="(max-width: 1023px) 100vw, 50vw" alt={p.alt} data-source="client" data-subject={p.nombre} />
        </div>
        <div className="muestrario__pie">
          <p className="muestrario__frase">{p.frase}</p>
          <p className="muestrario__texto">{p.tarjeta}</p>
          <a className="link" href={`/productos/${p.slug}/`}>Ver {p.nombre.toLowerCase()}</a>
        </div>
      </div>
    </div>
  );
}

type Cuarto = { nombre: string; busca: string; tapa: number; luz: string; foto: string; alt: string; modelos: [string, string, string][] };

// Cuartos y modelos: textos aprobados en docs/textos.md (sección 3). [slug de la página, nombre en el botón, foto que se muestra]
const CUARTOS: Cuarto[] = [
  { nombre: 'Recámara', busca: 'Oscurecer para dormir', tapa: 1, luz: 'Oscuro', foto: 'sheer-elegance-blackout', alt: 'Persiana Sheer Elegance blackout en un ventanal junto a un jarrón',
    modelos: [['enrollables', 'Enrollable blackout', 'enrollables'], ['sheer-elegance-blackout', 'Sheer Elegance blackout', 'sheer-elegance-blackout'], ['romanas', 'Romana blackout', 'romanas']] },
  { nombre: 'Sala y comedor', busca: 'Luz suave', tapa: 0.55, luz: 'Luz suave', foto: 'sheer-elegance-traslucida', alt: 'Persiana Sheer Elegance traslúcida sobre una sala con sillón y cojines',
    modelos: [['sheer-elegance-traslucida', 'Sheer Elegance traslúcida', 'sheer-elegance-traslucida'], ['persianas-de-madera', 'Madera', 'persianas-de-madera'], ['romanas', 'Romana traslúcida', 'romanas']] },
  { nombre: 'Sala de TV', busca: 'Bajar la luz y graduarla durante el día', tapa: 0.8, luz: 'A tu gusto', foto: 'sala-screen', alt: 'Sala con tres ventanas y persianas enrollables a media altura, sillones rojos y una lámpara blanca',
    modelos: [['sheer-elegance-blackout', 'Sheer Elegance blackout', 'sheer-elegance-blackout']] },
  { nombre: 'Oficina y estudio', busca: 'Controlar la luz sobre el escritorio', tapa: 0.65, luz: 'A tu gusto', foto: 'persianas-de-aluminio', alt: 'Persiana de aluminio de lamas delgadas junto a una lámpara negra',
    modelos: [['persianas-de-aluminio', 'Aluminio', 'persianas-de-aluminio'], ['persianas-de-madera', 'Madera', 'persianas-de-madera']] },
  { nombre: 'Ventanal o puerta corrediza', busca: 'Abrir por secciones', tapa: 0.4, luz: 'Por secciones', foto: 'panel-japones', alt: 'Panel japonés de tela gris en un ventanal con vista a la ciudad',
    modelos: [['panel-japones', 'Panel japonés', 'panel-japones'], ['cortinas-wave', 'Cortinas Wave', 'cortinas-wave']] },
  { nombre: 'Ver hacia afuera', busca: 'De día, sin perder la vista', tapa: 0.25, luz: 'Con vista', foto: 'enrollables', alt: 'Persiana enrollable gris en una ventana junto a una planta',
    modelos: [['enrollables', 'Enrollable screen', 'enrollables']] },
];

const Flecha = () => (
  <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 8h9M8.5 4.5 12 8l-3.5 3.5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg>
);

/** Una tarjeta por cuarto: al pasar por un modelo, la foto se cruza con la de ese modelo; al salir regresa la del cuarto. */
function TarjetaCuarto({ c }: { c: Cuarto }) {
  const [actual, setActual] = useState(c.foto);
  const [entrante, setEntrante] = useState<string | null>(null);
  const [entra, setEntra] = useState(false);
  const t = useRef<number | undefined>(undefined);
  const mostrar = (f: string) => {
    if (f === (entrante ?? actual)) return;
    window.clearTimeout(t.current);
    setEntrante(f);
    t.current = window.setTimeout(() => { setActual(f); setEntrante(null); }, 380);
  };
  useEffect(() => () => window.clearTimeout(t.current), []);
  const fa = img(actual);
  const fe = entrante ? img(entrante) : null;
  return (
    <li className={`cuarto${entra ? ' entra' : ''}`} style={{ ['--tapa' as string]: c.tapa }}
      onPointerEnter={() => { setEntra(true); requestAnimationFrame(() => requestAnimationFrame(() => setEntra(false))); }}
      onPointerLeave={() => mostrar(c.foto)}>
      <div className="cuarto__foto">
        <img src={fa.src} srcSet={fa.srcSet} sizes="(max-width: 639px) 180vw, (max-width: 1023px) 90vw, 760px" alt={c.alt} loading="lazy" data-source="client" data-subject={c.nombre} />
        {fe && <img className="cuarto__nueva" key={entrante} src={fe.src} srcSet={fe.srcSet} sizes="(max-width: 639px) 180vw, (max-width: 1023px) 90vw, 760px" alt="" aria-hidden="true" />}
      </div>
      <div className="cuarto__cuerpo">
        <div className="cuarto__cab">
          <h3>{c.nombre}</h3>
          <p className="cuarto__busca">{c.busca}</p>
          <span className="luz" role="img" aria-label={`Luz: ${c.luz}`}><span className="luz__ventana"><span className="luz__tela" /></span><span aria-hidden="true">{c.luz}</span></span>
        </div>
        <ul className="cuarto__modelos">
          {c.modelos.map(([slug, n, f]) => (
            <li key={n}><a href={`/productos/${slug}/`} onPointerEnter={() => mostrar(f)} onFocus={() => mostrar(f)}>{n}<Flecha /></a></li>
          ))}
        </ul>
      </div>
    </li>
  );
}

/** Qué modelo va en cada cuarto: seis tarjetas (elegido por el dueño el 2026-11-30, en lugar del medidor de luz). */
export function Cuartos() {
  return <ul className="cuartos">{CUARTOS.map((c) => <TarjetaCuarto key={c.nombre} c={c} />)}</ul>;
}
