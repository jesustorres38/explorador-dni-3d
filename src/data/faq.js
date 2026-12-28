/**
 * Preguntas frecuentes y fuentes. Se usan en build (vite.config.js) para:
 *   - la sección visible de FAQ y de fuentes en index.html,
 *   - el schema FAQPage del JSON-LD,
 *   - llms.txt.
 *
 * Las respuestas resumen los textos de src/data/parts.js; si cambias uno, revisa el otro.
 * `part` enlaza la pregunta con la parte que se resalta en la tarjeta 3D.
 */
export const FAQ = [
  {
    part: 'can',
    q: '¿Qué es el número CAN del DNI y para qué sirve?',
    a: 'El CAN (Card Access Number) es un número de seis cifras impreso en la esquina inferior derecha del anverso del DNI 4.0. Funciona como contraseña para conectar con el chip por NFC, por ejemplo desde el móvil: sin él no se puede iniciar la lectura inalámbrica, lo que evita que alguien lea tu DNI a distancia sin que lo sepas.',
  },
  {
    part: 'support-number',
    q: '¿Qué es el número de soporte del DNI y dónde está?',
    a: 'Es un código alfanumérico que está en el anverso, debajo de las fechas de emisión y validez. Identifica la tarjeta física concreta, no a la persona, así que cambia cada vez que renuevas el DNI o pides un duplicado. Algunas administraciones y bancos lo piden para comprobar que el documento presentado es el vigente.',
  },
  {
    part: 'dni-number',
    q: '¿Cambia el número del DNI al renovarlo?',
    a: 'No. El número de DNI (ocho cifras y una letra de control) es personal y se mantiene toda la vida. Lo que cambia al renovar es el número de soporte, que identifica cada tarjeta física.',
  },
  {
    part: 'chip',
    q: '¿Qué información guarda el chip del DNI?',
    a: 'El chip del reverso guarda tus datos, tu fotografía, tus huellas dactilares y los certificados electrónicos de autenticación y firma. Se lee por contacto o sin contacto (NFC) y permite identificarte y firmar electrónicamente en trámites en línea.',
  },
  {
    part: 'mrz',
    q: '¿Qué es la zona MRZ del DNI?',
    a: 'La MRZ (zona de lectura mecánica) son las tres líneas de caracteres de la parte inferior del reverso, en el formato internacional OACI 9303. Contienen el tipo de documento, el país, el número de soporte, el número de DNI, la fecha de nacimiento, el sexo, la fecha de caducidad y el nombre, con dígitos de control para detectar errores de lectura o alteraciones.',
  },
  {
    part: 'dates',
    q: '¿Cuánto tiempo es válido el DNI?',
    a: 'Depende de la edad del titular al expedirlo: 2 años para menores de 5, 5 años hasta los 30, 10 años hasta los 70 y permanente a partir de esa edad. Las fechas de emisión y validez figuran en el anverso.',
  },
];

export const SOURCES = [
  {
    name: 'Portal del DNI electrónico',
    publisher: 'Cuerpo Nacional de Policía',
    url: 'https://www.dnielectronico.es/PortalDNIe/',
  },
  {
    name: 'Policía Nacional',
    publisher: 'Ministerio del Interior',
    url: 'https://www.policia.es/',
  },
  {
    name: 'Reglamento (UE) 2019/1157 sobre la seguridad de los documentos de identidad',
    publisher: 'EUR-Lex',
    url: 'https://eur-lex.europa.eu/eli/reg/2019/1157/oj',
  },
  {
    name: 'Doc 9303: Documentos de viaje de lectura mecánica',
    publisher: 'OACI',
    url: 'https://www.icao.int/publications/doc-series/doc-9303',
  },
];

export const DISCLAIMER =
  'Web informativa sin carácter oficial. No está vinculada a la Policía Nacional ni al Ministerio del Interior. Para trámites, consulta el portal oficial del DNI electrónico.';
