import type { Metadata } from 'next';
import { Nav, Cierre } from '@/components/Marco';
import { empresa } from '@/data/empresa';

export const metadata: Metadata = { title: 'Créditos de fotos | Grupo Decorativo', description: 'Origen y licencia de las fotos del sitio de Grupo Decorativo.' };

export default function Creditos() {
  return (
    <>
      <Nav />
      <main id="top">
        <section className="section" aria-labelledby="cred-h">
          <div className="wrap grid">
            <div className="span-8 stack-4">
              <h1 id="cred-h">Créditos de fotos</h1>
              <p>Las fotos de persianas y cortinas son del álbum de productos de {empresa.nombre}.</p>
              <p>Foto de instalación de piso laminado: «CLASSEN Verlegung Laminat», de Raphael Mecke, licencia CC BY 4.0, vía Wikimedia Commons (commons.wikimedia.org/wiki/File:CLASSEN_Verlegung_Laminat.jpg). Recortada y reducida.</p>
              <p><a className="link" href="/">Volver al inicio</a></p>
            </div>
          </div>
        </section>
      </main>
      <Cierre titulo="Persianas y cortinas a medida, desde 2005" clave="a medida" linea={`${empresa.calle}, ${empresa.colonia}, La Paz.`} />
    </>
  );
}
