// Menú, cierre con pie y barra de WhatsApp del teléfono: el marcado de assets/starter.html del kit de taste
// (nav-mega, close-photo, footer-dark), con los textos aprobados en docs/textos.md.
import { ACCION, WA_GENERAL, empresa, otrosServicios } from '@/data/empresa';
import { productos, img } from '@/data/productos';
import { MenuVivo } from '@/components/MenuVivo';

// Titular con una sola palabra clave en letra manuscrita (Satisfy, como el logo). Opción 2 elegida por el dueño:
// una palabra por titular, el resto en Work Sans.
export function Clave({ t, k }: { t: string; k?: string }) {
  const i = k ? t.lastIndexOf(k) : -1;
  if (!k || i < 0) return <>{t}</>;
  return <>{t.slice(0, i)}<em className="manuscrita">{k}</em>{t.slice(i + k.length)}</>;
}

// Logo de WhatsApp (trazo de Simple Icons, CC0). El botón de WhatsApp va siempre en verde con este icono.
export const IconoWhatsApp = () => (
  <svg className="wa-ico" viewBox="0 0 24 24" aria-hidden="true">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z" />
  </svg>
);

export function BotonWhatsApp({ href = WA_GENERAL, className = 'btn btn--primary btn--wa' }: { href?: string; className?: string; flecha?: boolean }) {
  return (
    <a className={className} href={href} target="_blank" rel="noopener">
      <IconoWhatsApp />
      {ACCION}
    </a>
  );
}

const grupos = [
  { titulo: 'Persianas de tela', slugs: ['enrollables', 'sheer-elegance-traslucida', 'sheer-elegance-blackout', 'romanas'] },
  { titulo: 'Cortinas y verticales', slugs: ['cortinas-wave', 'cortinas-de-tela', 'panel-japones'] },
  { titulo: 'Horizontales', slugs: ['persianas-de-madera', 'persianas-de-aluminio'] },
];
const corto: Record<string, string> = {
  enrollables: 'Traslúcida, blackout o screen',
  'sheer-elegance-traslucida': 'Franjas para graduar la luz',
  'sheer-elegance-blackout': 'Franjas que oscurecen',
  romanas: 'Tela que sube en pliegues',
  'cortinas-wave': 'Ondas verticales de tela',
  'cortinas-de-tela': 'Ripplefold, pliegue, ojillo',
  'panel-japones': 'Paneles sobre riel',
  'persianas-de-madera': 'Lamas con veta natural',
  'persianas-de-aluminio': 'Lamas delgadas y discretas',
};

export function Nav({ base = '' }: { base?: string }) {
  const p = (slug: string) => productos.find((x) => x.slug === slug)!;
  const card = img('sala-screen');
  return (
    <header className="nav">
      <div className="wrap nav__bar">
        <a className="skip-link" href="#top">Ir al contenido</a>
        {/* Logo del cliente (contenido/Grupo Decorativo Logo on White.png): rombo y nombre en una línea, fondo transparente. */}
        <a className="nav__logo nav__logo--img" href={`${base}/#top`}>
          <img src="/logo-grupo-decorativo.png" width={1361} height={200} alt={empresa.nombre} />
        </a>
        <nav className="nav__links" aria-label="Principal">
          <div className="nav__item">
            <a className="nav__link" href={`${base}/#productos`}>
              Productos{' '}
              <svg className="chev" viewBox="0 0 12 12" aria-hidden="true"><path d="M3 4.5l3 3 3-3" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </a>
            {/* Panel D2 (2026-12-01): foto chica de cada modelo; la foto grande de la derecha sigue al modelo señalado (MenuVivo).
                En el teléfono (M2) los modelos se vuelven fotos en dos columnas (CSS en public/sitio.css). */}
            <div className="nav__menu">
              <div className="wrap grid">
                {grupos.map((g) => (
                  <div className="menu-col span-3" key={g.titulo}>
                    <p className="t-label">{g.titulo}</p>
                    {g.slugs.map((s) => {
                      const f = img(p(s).foto);
                      const chica = f.src.replace('.webp', '-640.webp');
                      return (
                        <a key={s} className="menu-row" href={`/productos/${s}/`} data-foto={chica} data-foto-set={f.srcSet} data-nombre={p(s).nombre} data-corto={corto[s]}>
                          <span className="menu-row__th"><img src={chica} alt="" loading="lazy" /></span>
                          <b className="menu-row__nombre">{p(s).nombre}</b>
                          <span className="menu-row__corto">{corto[s]}</span>
                        </a>
                      );
                    })}
                  </div>
                ))}
                <a className="menu-vista span-3" href={`${base}/#cuartos`}>
                  <span className="menu-vista__ph"><img src={card.src} srcSet={card.srcSet} sizes="300px" alt="" loading="lazy" /></span>
                  <b data-vista-t>Qué modelo va en cada cuarto</b>
                  <span data-vista-s>Según la luz que buscas</span>
                </a>
              </div>
            </div>
          </div>
          <div className="nav__item"><a className="nav__link" href={`${base}/#cuartos`}>Cuartos</a></div>
          <div className="nav__item"><a className="nav__link" href={`${base}/#cotizar`}>Cómo cotizar</a></div>
          <div className="nav__item"><a className="nav__link" href={`${base}/#servicios`}>Servicios</a></div>
        </nav>
        <div className="nav__actions">
          <BotonWhatsApp flecha={false} />
        </div>
        <MenuVivo />
        <button className="nav__toggle" type="button" aria-expanded="false" aria-label="Menú">
          <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true"><path d="M2 5h14M2 13h14" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" /></svg>
        </button>
      </div>
    </header>
  );
}

// Cierre: opción A elegida por el dueño (2026-12-01): sin foto; el logo completo (nombre y frase en blanco, rombo a color) a la derecha.
export function Cierre({ base = '', titulo, clave, linea }: { base?: string; titulo: string; clave?: string; linea: string }) {
  return (
    <footer className="footer closing footer--dark ground-inverse" id="contact" aria-labelledby="close-h">
      <div className="wrap">
        <div className="closing__cta cierre-logo">
          <div className="cierre-logo__texto">
            <div>
              <h2 id="close-h"><Clave t={titulo} k={clave} /></h2>
              <p className="t-lead">{linea}</p>
            </div>
            <BotonWhatsApp />
          </div>
          <div className="cierre-logo__marca"><img src="/logo-grupo-decorativo-blanco.png" width={1149} height={769} alt={`${empresa.nombre}: damos vida a tu espacio`} loading="lazy" /></div>
        </div>
        <div className="closing__links">
          <div className="grid">
            <div className="span-4 stack-4">
              <a className="nav__logo" href={`${base}/#top`}>{empresa.nombre}</a>
              <p className="footer__lede">{empresa.giro} en {empresa.ciudad}, desde {empresa.anio}.</p>
              <p><a className="link" href={empresa.mapa} target="_blank" rel="noopener">Cómo llegar</a></p>
            </div>
            <div className="span-2 start-7 footer__col">
              <h3>Productos</h3>
              <ul>
                <li><a href={`${base}/#productos`}>Persianas y cortinas</a></li>
                <li><a href={`${base}/#cuartos`}>Qué va en cada cuarto</a></li>
                <li><a href={`${base}/#servicios`}>Otros servicios</a></li>
              </ul>
            </div>
            <div className="span-2 footer__col">
              <h3>Cotizar</h3>
              <ul>
                <li><a href={`${base}/#cotizar`}>Cómo cotizar</a></li>
                <li><a href={`${base}/#preguntas`}>Preguntas</a></li>
              </ul>
            </div>
            <div className="span-2 footer__col">
              <h3>Empresa</h3>
              <ul>
                <li><a href={`${base}/#nosotros`}>Nosotros</a></li>
              </ul>
            </div>
          </div>
          <div className="footer__legal">
            <span>&copy; 2026 {empresa.nombre} &nbsp; <a href="/privacidad/">Aviso de privacidad</a></span>
            <a className="credits" href="/creditos/">Una foto vía Wikimedia Commons</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

export function BarraTelefono({ href = WA_GENERAL }: { href?: string }) {
  return (
    <nav className="actionbar" aria-label="Acción rápida">
      <BotonWhatsApp href={href} flecha={false} />
    </nav>
  );
}

export { otrosServicios };
