// Portada. Plan por pantallas en docs/plan-pagina.md; textos aprobados en docs/textos.md.
import { Nav, Cierre, BarraTelefono, BotonWhatsApp } from '@/components/Marco';
import { Celosia } from '@/components/Celosia';
import { Muestrario, Cuartos } from '@/components/Interactivo';
import { productos, img } from '@/data/productos';
import { empresa, otrosServicios } from '@/data/empresa';


export default function Inicio() {
  const portada = img('hero-cortinas');
  const panel = img('sala-panel');
  const piso = { src: '/img/photo-f147651987.webp', srcSet: '/img/photo-f147651987-500.webp 500w, /img/photo-f147651987-960.webp 960w, /img/photo-f147651987.webp 1280w' };
  const pasos = [
    { t: 'Manda una foto de la ventana', d: 'Agrega las medidas aproximadas: primero el ancho y después el alto.', f: img('estudio-enrollable'), alt: 'Ventana con persiana enrollable gris en un estudio con sillón y planta' },
    { t: 'Dinos qué buscas', d: 'Luz suave, más privacidad o un cuarto más oscuro. Con eso te ayudamos a elegir modelo y tela.', f: img('escritorio-enrollable'), alt: 'Persiana enrollable clara sobre una ventana con escritorio y silla de piel' },
    { t: 'Recibe el precio de tu medida', d: 'Si te convence, nosotros la instalamos.', f: img('oficina-enrollable'), alt: 'Persianas enrollables oscuras instaladas en una oficina con escritorio blanco' },
  ];

  return (
    <>
      <Nav />
      <main id="top">
        {/* HERO "Foto completa" (opción A, elegida 2026-11-30): la foto llena la pantalla y una persiana sube una vez al cargar.
            Foto de relleno: hero-cortinas (1080 px); se cambia por la versión mejorada de ≥1920 px. */}
        <section className="hero hero--photo" data-enter data-calm="right" aria-labelledby="hero-h">
          <img className="hero__bg" src={portada.src} srcSet={portada.srcSet} sizes="100vw" alt="Sala con cortinas grises y cortina delgada blanca en un ventanal de piso a techo; una mujer las abre" fetchPriority="high" data-source="client" data-subject="cortinas de tela" style={{ ['--ly-pos' as string]: '50% 45%', ['--ly-pos-phone' as string]: '46% 50%' }} />
          <div className="hero__bg persiana" aria-hidden="true" />
          <div className="wrap"><div className="hero-text">
            <div className="hero__text">
              <h1 id="hero-h">Persianas y cortinas a medida en <em className="manuscrita">La Paz</em></h1>
              <p className="hero__lead">Mándanos por WhatsApp una foto de tu ventana con el ancho y el alto aproximados. Te ayudamos a elegir modelo y tela, y te cotizamos.</p>
              <div className="btn-row"><BotonWhatsApp /><a className="btn btn--secondary" href="#productos">Ver productos</a></div>
            </div>
          </div></div>
        </section>

        {/* PRODUCTOS: el muestrario (opción C del preview de detalles) */}
        <section className="section" id="productos" aria-labelledby="productos-h">
          <div className="wrap">
            <div className="section-head">
              <h2 id="productos-h">Persianas y cortinas que <em className="manuscrita">instalamos</em></h2>
              <p>Nueve modelos. Pasa el dedo o el mouse por cada muestra para verla en un cuarto.</p>
            </div>
            <Muestrario />
          </div>
        </section>

        {/* NOSOTROS: momento word-highlight */}
        <section className="section statement ground-surface" id="nosotros" data-moment="word-highlight" aria-label="Nosotros">
          <Celosia />
          <div className="wrap">
            <p className="t-label">Desde 2005 en La Paz</p>
            <p className="mo-wh__text">Una persiana cambia cómo se siente un cuarto. La sala recibe la luz de la mañana sin el sol directo de la tarde, y la recámara <strong>por fin se oscurece</strong>. Desde 2005 vestimos ventanas en La Paz, cada una a su medida y con la tela que tú escoges.</p>
          </div>
        </section>

        {/* CUARTOS: una tarjeta por cuarto con sus modelos (elegido 2026-11-30; reemplaza al medidor de luz) */}
        <section className="section" id="cuartos" aria-labelledby="cuartos-h">
          <div className="wrap">
            <div className="section-head section-head--split">
              <h2 id="cuartos-h">Qué modelo va en cada <em className="manuscrita">cuarto</em></h2>
              <p>Depende de cuánta luz quieres dejar pasar y de cuánta privacidad necesitas.</p>
            </div>
            <Cuartos />
          </div>
        </section>

        {/* COTIZAR: tres pasos con foto */}
        <section className="section ground-surface" id="cotizar" aria-labelledby="cotizar-h">
          <div className="wrap">
            <div className="section-head">
              <h2 id="cotizar-h">Cómo pedir tu cotización en <em className="manuscrita">3 pasos</em></h2>
              <p>Se hace por WhatsApp, con una foto que tomas desde tu celular.</p>
            </div>
            <div className="grid">
              {pasos.map((s, i) => (
                <article className="card card--row span-4" key={s.t}>
                  <span className="step-num">{i + 1}</span>
                  <h3>{s.t}</h3>
                  <p>{s.d}</p>
                  <div className="panel"><img className="frame__img" src={s.f.src} srcSet={s.f.srcSet} sizes="(max-width: 1023px) 100vw, 420px" alt={s.alt} loading="lazy" data-source="client" data-subject="persianas" /></div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* SERVICIOS: la banda oscura (dark-band): foto ancha y la lista en tres columnas */}
        <section className="section ground-inverse" id="servicios" aria-labelledby="servicios-h">
          <div className="wrap">
            <div className="section-head">
              <h2 id="servicios-h"><em className="manuscrita">También</em> instalamos toldos, pisos y aire acondicionado</h2>
              <p>Además de persianas y cortinas, vendemos e instalamos lo que sigue. Pregunta por el mismo WhatsApp.</p>
            </div>
            <figure className="servicios__banda">
              <img src={piso.src} srcSet={piso.srcSet} sizes="(max-width: 639px) 140vw, 100vw" alt="Manos de un instalador acomodando una tabla de piso laminado" loading="lazy" data-source="stand-in" data-subject="instalación de piso laminado" />
            </figure>
            <ul className="rows servicios__lista">
              {otrosServicios.map((s) => <li key={s}><span className="rows__name">{s}</span></li>)}
            </ul>
          </div>
        </section>

        {/* PREGUNTAS: texto y respuestas a la izquierda, foto a la derecha */}
        <section className="section" id="preguntas" aria-labelledby="preguntas-h">
          <div className="wrap grid">
            <div className="span-6">
              <div className="section-head">
                <h2 id="preguntas-h">Preguntas antes de <em className="manuscrita">cotizar</em></h2>
                <p>Lo que más nos preguntan por WhatsApp antes de mandar la foto.</p>
              </div>
              <div className="faq">
                <div className="faq__item"><h3>¿Cómo mido mi ventana?</h3><p>Con una cinta métrica: primero el ancho y después el alto. Para cotizar bastan medidas aproximadas.</p></div>
                <div className="faq__item"><h3>¿Qué diferencia hay entre traslúcida, blackout y screen?</h3><p>La traslúcida suaviza la luz y la blackout oscurece el cuarto. La screen filtra el sol y, de día, te deja ver hacia afuera.</p></div>
                <div className="faq__item"><h3>¿Cuál conviene para una recámara?</h3><p>Una blackout: enrollable, Sheer Elegance o romana.</p></div>
                <div className="faq__item"><h3>¿Por qué no hay precios en la página?</h3><p>El precio cambia con el ancho, el alto y la tela que elijas, así que cotizamos cada ventana aparte.</p></div>
              </div>
            </div>
            <div className="frame frame--photo span-6 start-7 preguntas__foto">
              <img className="frame__img" src={panel.src} srcSet={panel.srcSet} sizes="(max-width: 1023px) 100vw, 50vw" alt="Paneles japoneses de tela clara en un ventanal, con sillones rojos y mesa de centro" loading="lazy" data-source="client" data-subject="panel japonés" />
            </div>
          </div>
        </section>
      </main>

      <Cierre
        titulo="Persianas y cortinas a medida, desde 2005"
        clave="a medida"
        linea={`Mándanos la foto de tu ventana o visítanos en ${empresa.calle}, ${empresa.colonia}, La Paz.`}
      />
      <BarraTelefono />
    </>
  );
}

