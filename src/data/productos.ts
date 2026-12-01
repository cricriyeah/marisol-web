// Catálogo. Textos aprobados en docs/textos.md (fuente: álbum de productos del cliente).
// foto: nombre del archivo en public/img (sin extensión); scripts/optimize-images.mjs genera {foto}.webp y {foto}-640.webp.

export type Opcion = { nombre: string; texto: string };

export type Producto = {
  slug: string;
  nombre: string;
  categoria: string;
  tarjeta: string; // línea de la tarjeta en la portada
  frase: string;
  descripcion: string;
  opciones?: Opcion[];
  vaBienEn?: string;
  detalle?: string;
  foto: string;
  alt: string;
};

export const productos: Producto[] = [
  {
    slug: 'enrollables',
    nombre: 'Persianas enrollables',
    categoria: 'Persianas de tela',
    tarjeta: 'La tela se recoge en un tubo y deja la ventana despejada. Traslúcida, blackout o screen.',
    frase: 'Una ventana, tres maneras de vestirla.',
    descripcion:
      'La tela se recoge en un tubo y deja la ventana despejada. Elige el tejido según la luz y la privacidad que quieres en el cuarto.',
    opciones: [
      { nombre: 'Traslúcida', texto: 'suaviza la luz natural.' },
      { nombre: 'Blackout', texto: 'oscurece el cuarto; buena opción para recámaras.' },
      { nombre: 'Screen', texto: 'filtra el sol y de día te deja ver hacia afuera.' },
    ],
    foto: 'enrollables',
    alt: 'Persiana enrollable gris bajada a media ventana en una sala con sillón claro',
  },
  {
    slug: 'sheer-elegance-traslucida',
    nombre: 'Sheer Elegance traslúcida',
    categoria: 'Persianas de tela',
    tarjeta: 'Dos capas con franjas transparentes y traslúcidas: al moverlas entra más o menos luz.',
    frase: 'Para la luz de la mañana.',
    descripcion:
      'Dos capas de tela alternan franjas transparentes y traslúcidas. Al moverlas dejas entrar más luz, o la suavizas cuando el sol pega fuerte.',
    vaBienEn: 'salas, comedores y cuartos donde quieres seguir con luz natural.',
    foto: 'sheer-elegance-traslucida',
    alt: 'Persiana Sheer Elegance de franjas sobre un ventanal que da a un bosque, con sala abajo',
  },
  {
    slug: 'sheer-elegance-blackout',
    nombre: 'Sheer Elegance blackout',
    categoria: 'Persianas de tela',
    tarjeta: 'Las franjas opacas oscurecen el cuarto al alinearse. Al separarlas, vuelve la luz.',
    frase: 'Franjas que ajustas a tu ritmo.',
    descripcion:
      'Las franjas opacas oscurecen el cuarto al alinearse. Cuando las separas, las franjas transparentes vuelven a dejar pasar la luz.',
    vaBienEn: 'recámaras y salas de TV donde quieres más oscuridad y graduar la luz durante el día.',
    foto: 'sheer-elegance-blackout',
    alt: 'Persiana Sheer Elegance gris con franjas en un comedor con mesa de madera',
  },
  {
    slug: 'cortinas-wave',
    nombre: 'Cortinas Wave',
    categoria: 'Cortinas verticales',
    tarjeta: 'Bandas verticales de tela que forman ondas parejas, de arriba abajo.',
    frase: 'Ondas de arriba abajo.',
    descripcion:
      'Sus bandas verticales de tela forman ondas continuas y parejas. Lucen sobre todo en ventanales altos y puertas corredizas.',
    detalle: 'La tela de la línea que mostramos resiste el agua.',
    foto: 'cortinas-wave',
    alt: 'Cortina vertical Wave blanca en un ventanal alto junto a un sillón azul',
  },
  {
    slug: 'cortinas-de-tela',
    nombre: 'Cortinas de tela',
    categoria: 'Cortinas de tela',
    tarjeta: 'Ripplefold, pliegue francés u ojillo: el acabado de arriba cambia cómo cae la tela.',
    frase: 'Tres formas de que caiga la tela.',
    descripcion:
      'El acabado de la parte de arriba cambia cómo se ve la cortina, del riel o la barra hasta el piso.',
    opciones: [
      { nombre: 'Ripplefold', texto: 'ondas parejas sobre un riel.' },
      { nombre: 'Pliegue francés', texto: 'pliegues marcados arriba y una caída más clásica.' },
      { nombre: 'Ojillo', texto: 'aros en la tela que pasan directo por una barra.' },
    ],
    foto: 'cortinas-de-tela',
    alt: 'Cortinas de tela delgada a lo largo de un ventanal en una recámara amplia',
  },
  {
    slug: 'persianas-de-madera',
    nombre: 'Persianas de madera',
    categoria: 'Persianas horizontales',
    tarjeta: 'Lamas que se inclinan para dirigir la luz, con las vetas y el tono de la madera.',
    frase: 'La madera, también en la ventana.',
    descripcion:
      'Las lamas se inclinan para dirigir la luz y ajustar la privacidad. Las vetas y los tonos de la madera le dan textura al cuarto.',
    vaBienEn: 'salas, estudios y comedores con muebles o acabados de madera.',
    foto: 'persianas-de-madera',
    alt: 'Persianas horizontales de madera oscura en las ventanas de una sala con chimenea',
  },
  {
    slug: 'persianas-de-aluminio',
    nombre: 'Persianas de aluminio',
    categoria: 'Persianas horizontales',
    tarjeta: 'Lamas delgadas para graduar la luz. Se ven discretas hasta en ventanas chicas.',
    frase: 'Líneas finas y la luz a tu gusto.',
    descripcion:
      'Las lamas de aluminio se inclinan para graduar la luz. Su perfil delgado se ve discreto, incluso en ventanas chicas.',
    vaBienEn: 'oficinas, estudios y cuartos de estilo contemporáneo.',
    foto: 'persianas-de-aluminio',
    alt: 'Persiana horizontal de aluminio plateado junto a una lámpara negra y un cuadro',
  },
  {
    slug: 'panel-japones',
    nombre: 'Panel japonés',
    categoria: 'Persianas verticales',
    tarjeta: 'Paneles anchos de tela que se deslizan sobre un riel y se juntan a un lado.',
    frase: 'Paneles que se juntan a un lado.',
    descripcion:
      'Los paneles anchos de tela se deslizan sobre un riel y se enciman al abrir. Su caída recta acompaña el ancho de los ventanales grandes.',
    vaBienEn: 'puertas corredizas y ventanales amplios que quieres abrir por secciones.',
    foto: 'panel-japones',
    alt: 'Paneles japoneses grises abiertos a los lados de un ventanal con vista a la ciudad',
  },
  {
    slug: 'romanas',
    nombre: 'Persianas romanas',
    categoria: 'Persianas de tela',
    tarjeta: 'Al subir, la tela se dobla en pliegues horizontales. Traslúcida o blackout.',
    frase: 'La tela se recoge en pliegues.',
    descripcion:
      'Al subir, la tela forma pliegues horizontales. Al bajar, cubre la ventana y el tejido se vuelve parte de la decoración.',
    opciones: [
      { nombre: 'Traslúcida', texto: 'para salas o comedores con luz suave.' },
      { nombre: 'Blackout', texto: 'para recámaras donde prefieres más oscuridad.' },
    ],
    foto: 'romanas',
    alt: 'Persianas romanas grises recogidas en tres ventanas que dan a un jardín',
  },
];

export const cuartos = [
  { cuarto: 'Recámara', busca: 'Oscurecer para dormir', modelos: ['enrollables', 'sheer-elegance-blackout', 'romanas'], texto: 'Enrollable blackout, Sheer Elegance blackout, romana blackout' },
  { cuarto: 'Sala de TV', busca: 'Bajar la luz y graduarla durante el día', modelos: ['sheer-elegance-blackout'], texto: 'Sheer Elegance blackout' },
  { cuarto: 'Sala y comedor', busca: 'Luz suave', modelos: ['sheer-elegance-traslucida', 'persianas-de-madera', 'romanas'], texto: 'Sheer Elegance traslúcida, madera, romana traslúcida' },
  { cuarto: 'Oficina y estudio', busca: 'Controlar la luz sobre el escritorio', modelos: ['persianas-de-aluminio', 'persianas-de-madera'], texto: 'Aluminio, madera' },
  { cuarto: 'Ventanal o puerta corrediza', busca: 'Abrir por secciones', modelos: ['panel-japones', 'cortinas-wave'], texto: 'Panel japonés, cortinas Wave' },
];

import anchos from './fotos.json';

export function img(foto: string) {
  const a = (anchos as Record<string, { w: number; w640: number }>)[foto];
  return { src: `/img/${foto}.webp`, srcSet: `/img/${foto}-640.webp ${a.w640}w, /img/${foto}.webp ${a.w}w` };
}
