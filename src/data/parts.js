/**
 * Partes del DNI 4.0.
 *
 * `region` está en coordenadas normalizadas (0–1) sobre la textura de su cara,
 * con el origen arriba a la izquierda, tal y como se ve esa cara de frente.
 * La misma región sirve para:
 *   - dibujar el resaltado sobre la textura,
 *   - detectar el clic sobre la tarjeta (raycasting → UV → región),
 *   - colocar el pin (centro de la región).
 */
export const PARTS = [
  // ───────────── ANVERSO ─────────────
  {
    id: 'eu-flag',
    side: 'front',
    name: 'Bandera de la UE y de España',
    category: 'Identificación del documento',
    icon: 'flag',
    region: { x: 0.04, y: 0.07, w: 0.26, h: 0.14 },
    what: 'La bandera europea con el código de país «ES» en su interior y la bandera de España. Las incluyen todos los documentos de identidad emitidos según el Reglamento (UE) 2019/1157.',
    usage: 'Permite reconocer de un vistazo que se trata de un documento de identidad europeo expedido por España, válido como documento de viaje dentro de la UE y del espacio Schengen.',
  },
  {
    id: 'chip-symbol',
    side: 'front',
    name: 'Símbolo de documento con chip',
    category: 'Identificación del documento',
    icon: 'contactless',
    region: { x: 0.86, y: 0.07, w: 0.09, h: 0.1 },
    what: 'Pictograma normalizado por la OACI (Organización de Aviación Civil Internacional) que indica que el documento lleva un chip electrónico sin contacto.',
    usage: 'Avisa a los controles fronterizos y a los lectores automáticos de que pueden leer el chip del documento por radiofrecuencia.',
  },
  {
    id: 'dni-number',
    side: 'front',
    name: 'Número de DNI',
    category: 'Datos del titular',
    icon: 'badge',
    region: { x: 0.39, y: 0.2, w: 0.36, h: 0.08 },
    what: 'Ocho cifras y una letra de control. El número es personal y se mantiene toda la vida, aunque renueves el documento. La letra se calcula a partir de las cifras para detectar errores al copiarlo.',
    usage: 'Es tu identificador ante la Administración. También es tu NIF a efectos fiscales y se pide en contratos, bancos, matrículas, recetas y en casi cualquier trámite oficial.',
  },
  {
    id: 'photo',
    side: 'front',
    name: 'Fotografía del titular',
    category: 'Datos biométricos',
    icon: 'face',
    region: { x: 0.04, y: 0.27, w: 0.32, h: 0.66 },
    what: 'Retrato del titular grabado con láser en el interior de la tarjeta de policarbonato. No es una foto pegada ni impresa en la superficie, así que no se puede despegar ni sustituir.',
    usage: 'Sirve para comprobar visualmente que quien presenta el documento es su titular. La misma imagen va guardada en el chip para la verificación automática.',
  },
  {
    id: 'personal-data',
    side: 'front',
    name: 'Datos de filiación',
    category: 'Datos del titular',
    icon: 'person',
    region: { x: 0.39, y: 0.28, w: 0.57, h: 0.3 },
    what: 'Apellidos, nombre, sexo, nacionalidad y fecha de nacimiento del titular, con los rótulos en castellano.',
    usage: 'Identifican legalmente a la persona. Son los datos que se copian al rellenar formularios, registrarse en un hotel o firmar un contrato.',
  },
  {
    id: 'dates',
    side: 'front',
    name: 'Fechas de emisión y validez',
    category: 'Vigencia',
    icon: 'event',
    region: { x: 0.39, y: 0.585, w: 0.38, h: 0.08 },
    what: 'La fecha en que se expidió el documento y la fecha hasta la que es válido. La validez depende de la edad: 2 años para menores de 5, 5 años hasta los 30, 10 años hasta los 70 y permanente a partir de esa edad.',
    usage: 'Indican si el documento está en vigor. Un DNI caducado no sirve para viajar y puede ser rechazado en trámites.',
  },
  {
    id: 'support-number',
    side: 'front',
    name: 'Número de soporte',
    category: 'Identificación del documento',
    icon: 'tag',
    region: { x: 0.39, y: 0.67, w: 0.24, h: 0.08 },
    what: 'Código alfanumérico que identifica la tarjeta física concreta, no a la persona. Cambia cada vez que renuevas el DNI o pides un duplicado.',
    usage: 'Algunas administraciones y bancos lo piden para comprobar que el documento presentado es el vigente y no uno anterior, perdido o robado.',
  },
  {
    id: 'signature',
    side: 'front',
    name: 'Firma del titular',
    category: 'Datos del titular',
    icon: 'signature',
    region: { x: 0.42, y: 0.76, w: 0.32, h: 0.14 },
    what: 'Reproducción de la firma manuscrita que el titular hizo en la oficina al expedir el documento.',
    usage: 'Permite cotejarla con la firma de un contrato o documento en papel para comprobar que la ha firmado el titular.',
  },
  {
    id: 'ghost-image',
    side: 'front',
    name: 'Imagen secundaria',
    category: 'Elemento de seguridad',
    icon: 'filter_center_focus',
    region: { x: 0.81, y: 0.59, w: 0.14, h: 0.18 },
    what: 'Segunda versión, más pequeña, del retrato del titular, acompañada de la fecha de validez en formato corto.',
    usage: 'Dificulta las falsificaciones: alterar la foto principal no basta, porque también habría que reproducir esta copia grabada.',
  },
  {
    id: 'can',
    side: 'front',
    name: 'Número CAN',
    category: 'Acceso al chip',
    icon: 'pin',
    region: { x: 0.76, y: 0.8, w: 0.2, h: 0.11 },
    what: 'CAN (Card Access Number): un número de seis cifras impreso en la esquina inferior derecha.',
    usage: 'Funciona como contraseña para conectar con el chip por NFC, por ejemplo desde el móvil. Sin él no se puede iniciar la lectura inalámbrica, lo que evita que alguien lea tu DNI a distancia sin que lo sepas.',
  },

  // ───────────── REVERSO ─────────────
  {
    id: 'chip',
    side: 'back',
    name: 'Chip electrónico',
    category: 'Acceso al chip',
    icon: 'memory',
    region: { x: 0.11, y: 0.31, w: 0.17, h: 0.22 },
    what: 'Microprocesador que se lee tanto por contacto como sin contacto (NFC). Guarda tus datos, tu fotografía, tus huellas dactilares y los certificados electrónicos de autenticación y firma.',
    usage: 'Permite identificarte y firmar electrónicamente en trámites en línea, y verificar el documento en fronteras y controles de forma automática y segura.',
  },
  {
    id: 'window',
    side: 'back',
    name: 'Ventana transparente',
    category: 'Elemento de seguridad',
    icon: 'view_in_ar',
    region: { x: 0.12, y: 0.12, w: 0.15, h: 0.12 },
    what: 'Zona transparente del policarbonato con información grabada con láser. Se ve desde las dos caras de la tarjeta.',
    usage: 'Es un elemento de seguridad difícil de copiar: una falsificación impresa no reproduce la transparencia ni el grabado interior.',
  },
  {
    id: 'team',
    side: 'back',
    name: 'Equipo expedidor',
    category: 'Identificación del documento',
    icon: 'apartment',
    region: { x: 0.02, y: 0.3, w: 0.07, h: 0.3 },
    what: 'Código impreso en vertical que identifica la oficina y el equipo que expidió el documento.',
    usage: 'Permite saber dónde se tramitó el DNI, algo útil para comprobaciones administrativas o policiales.',
  },
  {
    id: 'address',
    side: 'back',
    name: 'Domicilio',
    category: 'Datos del titular',
    icon: 'home',
    region: { x: 0.29, y: 0.05, w: 0.38, h: 0.2 },
    what: 'Dirección, localidad y provincia de residencia que constaban cuando se expidió el documento.',
    usage: 'Acredita el domicilio en algunos trámites. Si te mudas, puedes actualizarlo en una oficina de expedición.',
  },
  {
    id: 'birthplace',
    side: 'back',
    name: 'Lugar de nacimiento',
    category: 'Datos del titular',
    icon: 'location_on',
    region: { x: 0.29, y: 0.3, w: 0.3, h: 0.15 },
    what: 'Localidad y provincia (o país) donde nació el titular.',
    usage: 'Completa la identificación de la persona y figura en registros civiles y otros trámites.',
  },
  {
    id: 'parents',
    side: 'back',
    name: 'Hijo/a de',
    category: 'Datos del titular',
    icon: 'family_restroom',
    region: { x: 0.29, y: 0.46, w: 0.3, h: 0.1 },
    what: 'Nombres de pila del padre y/o de la madre del titular.',
    usage: 'Sirve como dato adicional para distinguir a personas con el mismo nombre y apellidos.',
  },
  {
    id: 'mrz',
    side: 'back',
    name: 'Zona de lectura mecánica (MRZ)',
    category: 'Lectura automática',
    icon: 'document_scanner',
    region: { x: 0.03, y: 0.63, w: 0.94, h: 0.3 },
    what: 'Tres líneas de caracteres en el formato internacional OACI 9303. Contienen el tipo de documento, el país, el número de soporte, el número de DNI, la fecha de nacimiento, el sexo, la fecha de caducidad y el nombre, junto con dígitos de control.',
    usage: 'Las leen escáneres en aeropuertos, hoteles o bancos para capturar los datos sin errores. Los dígitos de control detectan si algún carácter se ha leído mal o se ha alterado.',
  },
];

export const PARTS_BY_ID = Object.fromEntries(PARTS.map((p) => [p.id, p]));

/** Devuelve la parte cuya región contiene el punto (u, v) normalizado de una cara. */
export function partAt(side, u, v) {
  return (
    PARTS.find(
      (p) =>
        p.side === side &&
        u >= p.region.x &&
        u <= p.region.x + p.region.w &&
        v >= p.region.y &&
        v <= p.region.y + p.region.h,
    ) ?? null
  );
}
