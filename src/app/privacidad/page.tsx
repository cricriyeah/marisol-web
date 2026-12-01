import type { Metadata } from 'next';
import { Nav, Cierre } from '@/components/Marco';
import { empresa } from '@/data/empresa';

export const metadata: Metadata = { title: 'Aviso de privacidad | Grupo Decorativo', description: 'Qué datos maneja el sitio de Grupo Decorativo y cómo contactarnos sobre ellos.' };

// Texto base para revisión del cliente: el sitio no tiene formularios ni cookies propias.
export default function Privacidad() {
  return (
    <>
      <Nav />
      <main id="top">
        <section className="section" aria-labelledby="priv-h">
          <div className="wrap grid">
            <div className="span-8 stack-4">
              <h1 id="priv-h">Aviso de privacidad</h1>
              <p>Este sitio no tiene formularios y no guarda datos personales. Cuando nos escribes por WhatsApp, la conversación pasa por WhatsApp y se rige por sus propios términos.</p>
              <p>Los datos que nos mandes por ese medio (tu nombre, fotos de tu ventana y medidas) los usamos solo para cotizar e instalar tu pedido.</p>
              <p>Responsable: {empresa.fundadora}, {empresa.nombre}, {empresa.calle}, {empresa.colonia}, {empresa.ciudad}.</p>
              <p><a className="link" href="/">Volver al inicio</a></p>
            </div>
          </div>
        </section>
      </main>
      <Cierre titulo="Persianas y cortinas a medida, desde 2005" clave="a medida" linea={`${empresa.calle}, ${empresa.colonia}, La Paz.`} />
    </>
  );
}
