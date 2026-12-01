// Página de cada modelo: hero split con la foto del modelo, sus opciones, otros modelos y el cierre.
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Nav, Cierre, BarraTelefono, BotonWhatsApp, Clave } from '@/components/Marco';
import { productos, img } from '@/data/productos';
import { waModelo } from '@/data/empresa';

// El h1 nombra la categoría y el lugar (copy.md, regla 1).
const titulo: Record<string, string> = {
  enrollables: 'Persianas enrollables a medida en La Paz',
  'sheer-elegance-traslucida': 'Persianas Sheer Elegance traslúcidas en La Paz',
  'sheer-elegance-blackout': 'Persianas Sheer Elegance blackout en La Paz',
  'cortinas-wave': 'Cortinas verticales Wave en La Paz',
  'cortinas-de-tela': 'Cortinas de tela a medida en La Paz',
  'persianas-de-madera': 'Persianas horizontales de madera en La Paz',
  'persianas-de-aluminio': 'Persianas horizontales de aluminio en La Paz',
  'panel-japones': 'Persianas de panel japonés en La Paz',
  romanas: 'Persianas romanas a medida en La Paz',
};

export function generateStaticParams() {
  return productos.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = productos.find((x) => x.slug === slug);
  if (!p) return {};
  return {
    title: `${titulo[p.slug]} | Grupo Decorativo`,
    description: `${p.descripcion} Cotiza por WhatsApp con una foto de tu ventana.`,
  };
}

export default async function Modelo({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = productos.find((x) => x.slug === slug);
  if (!p) notFound();
  const f = img(p.foto);
  const wa = waModelo(p.nombre.toLowerCase().startsWith('persianas') || p.nombre.toLowerCase().startsWith('cortinas') ? p.nombre.toLowerCase() : `persianas ${p.nombre.toLowerCase()}`);
  const i = productos.indexOf(p);
  const otros = [1, 2, 3].map((k) => productos[(i + k) % productos.length]);

  return (
    <>
      <Nav base="" />
      <main id="top">
        <section className="hero hero--split" data-enter aria-labelledby="hero-h">
          <div className="wrap">
            <div className="hero-text grid hero-split">
              <div className="hero-copy span-6">
                <p className="hero-notice">{p.categoria} · {p.frase}</p>
                <h1 id="hero-h"><Clave t={titulo[p.slug]} k="La Paz" /></h1>
                <p className="t-lead">{p.descripcion}</p>
                <div className="btn-row">
                  <BotonWhatsApp href={wa} />
                  <a className="btn btn--secondary" href="/#productos">Ver otros modelos</a>
                </div>
                {(p.opciones || p.vaBienEn || p.detalle) && (
                  <dl className="hero-facts">
                    {p.opciones?.map((o) => <div key={o.nombre}><dt>{o.nombre}</dt><dd>{o.texto}</dd></div>)}
                    {p.vaBienEn && <div><dt>Va bien en</dt><dd>{p.vaBienEn}</dd></div>}
                    {p.detalle && <div><dt>Detalle</dt><dd>{p.detalle}</dd></div>}
                  </dl>
                )}
              </div>
              <div className="hero-visual frame frame--photo span-6 start-7">
                <img className="frame__img" src={f.src} srcSet={f.srcSet} sizes="(max-width: 1023px) 100vw, 50vw" alt={p.alt} fetchPriority="high" data-source="client" data-subject={p.nombre} />
              </div>
            </div>
          </div>
        </section>

        <section className="section" id="otros" aria-labelledby="otros-h">
          <div className="wrap">
            <div className="section-head">
              <h2 id="otros-h">Otros modelos que <em className="manuscrita">instalamos</em></h2>
              <p>Todos se cotizan igual: una foto de la ventana con el ancho y el alto.</p>
            </div>
            <div className="grid productos">
              {otros.map((o) => {
                const fo = img(o.foto);
                return (
                  <a className="card card--row card--open span-4" href={`/productos/${o.slug}/`} key={o.slug}>
                    <div className="panel"><img className="frame__img" src={fo.src} srcSet={fo.srcSet} sizes="(max-width: 1023px) 100vw, 420px" alt={o.alt} loading="lazy" data-source="client" data-subject={o.nombre} /></div>
                    <h3>{o.nombre}</h3>
                    <p>{o.tarjeta}</p>
                  </a>
                );
              })}
            </div>
          </div>
        </section>
      </main>
      <Cierre
        titulo={`Cotización de ${p.nombre} a tu medida`}
        clave="a tu medida"
        linea="Manda por WhatsApp la foto de tu ventana con el ancho y el alto aproximados."
      />
      <BarraTelefono href={wa} />
    </>
  );
}
