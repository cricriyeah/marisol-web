// Datos de la empresa. Fuente: currículum, tarjeta de presentación y álbum de productos del cliente.
// Lo que no viene en esos documentos no va aquí (horario, reseñas): ver docs/textos.md, "Pendiente del cliente".

export const empresa = {
  nombre: 'Grupo Decorativo',
  giro: 'Decoración y acabados',
  fundadora: 'Marisol Ibarra Gómez',
  fundacion: '20 de agosto de 2005',
  anio: 2005,
  ciudad: 'La Paz, B.C.S.',
  calle: 'San Martín esquina Paracutín',
  colonia: 'colonia Santa Fe',
  // Solo para el enlace de WhatsApp; el número no se imprime en la página (pendiente de decisión del cliente).
  whatsapp: '526121030404',
  mapa: `https://www.openstreetmap.org/search?query=${encodeURIComponent('Calle San Martín, Santa Fe, La Paz, Baja California Sur')}`,
} as const;

// Alternativa B aprobada en docs/textos.md: la A no cabe en un botón a 320 px.
export const ACCION = 'Cotizar por WhatsApp';

export function waLink(texto: string) {
  return `https://wa.me/${empresa.whatsapp}?text=${encodeURIComponent(texto)}`;
}

export const WA_GENERAL = waLink(
  'Hola, quiero cotizar persianas o cortinas. Te mando foto de mi ventana y medidas (ancho x alto).',
);

export function waModelo(modelo: string) {
  return waLink(`Hola, quiero cotizar ${modelo}. Te mando foto de mi ventana y medidas (ancho x alto).`);
}

export const otrosServicios = [
  'Toldos retráctiles, manuales o motorizados',
  'Cortinas contra huracanes',
  'Pisos laminados y de vinil imitación madera',
  'Alfombras en rollo y modulares',
  'Pisos conductivos para quirófanos',
  'Cortinas antibacterianas',
  'Cortinas hawaianas',
  'Viniles decorativos',
  'Aire acondicionado: minisplit, paquete y cassette',
];
