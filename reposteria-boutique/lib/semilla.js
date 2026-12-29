/* Datos iniciales. Solo se usan la primera vez (si falta el archivo en /datos).
   Después todo se cambia desde el panel /admin. */

const ajustes = {
  nombre: 'Almíbar',
  subtitulo: 'Pastelería y obrador',
  ciudad: 'Granada',
  direccion: 'Calle de ejemplo, 12 · 18001 Granada',
  telefono: '600 000 000',
  whatsapp: '34600000000',
  email: 'hola@almibar-granada.es',
  instagram: 'https://www.instagram.com/',
  horario: 'Lunes a sábado · 9:30–14:00 y 17:00–20:30\nDomingo · 10:00–14:00',
  aviso: 'Encargos de tartas con 48 h de antelación. Envío en Granada desde 4,90 €.',
  envioPrecio: 4.9,
  envioGratisDesde: 60,
  antelacionObrador: 48,
  antelacionDespensa: 24,
  diasCerrado: [],
  franjas: ['Mañana · 10:00–14:00', 'Tarde · 17:00–20:00'],
  pedidosAbiertos: true,
  portadaTitulo: 'Tartas que hacen *fiesta*, hechas a mano en Granada.',
  portadaTexto: 'Tartas por encargo, la despensa del repostero y la parte dulce de tus celebraciones. Horneamos cada mañana con mantequilla, fruta de temporada y chocolate de origen.',
  nosotrosTitulo: 'Un obrador pequeño, de los de *antes*',
  nosotrosTexto: 'Almíbar empezó en una cocina familiar, con recetas apuntadas a lápiz y la manía de hacer cada tarta como si fuera para nuestra propia fiesta.\n\nHoy seguimos igual, solo que con un horno más grande. No usamos premezclas ni conservantes: lo que ves en el mostrador se ha hecho esa mañana o la víspera.\n\nTambién queremos que hornees tú. Por eso vendemos los mismos ingredientes y utensilios que usamos cada día, y damos talleres en el obrador.',
  tamanos: [
    { id: '6', nombre: '6 raciones', factor: 1 },
    { id: '10', nombre: '10 raciones', factor: 1.55 },
    { id: '15', nombre: '15 raciones', factor: 2.2 }
  ],
  faq: [
    { p: '¿Con cuánta antelación encargo una tarta?', r: 'Las tartas de la tienda, con 48 horas. Las tartas a medida con decoración especial, con 5 días. Para bodas, mejor con uno a tres meses.' },
    { p: '¿Hacéis envíos?', r: 'En Granada capital y área metropolitana, con vehículo refrigerado: 4,90 €, gratis desde 60 €. Ingredientes y utensilios se envían a toda España.' },
    { p: '¿Tenéis opciones sin gluten o veganas?', r: 'Sí, bajo pedido. En el obrador se manipulan alérgenos, así que en caso de celiaquía o alergia grave consúltanos antes de encargar.' },
    { p: '¿Cómo se paga?', r: 'En tienda al recoger, por Bizum o con tarjeta. Para eventos pedimos una señal del 30 % para reservar la fecha.' },
    { p: '¿Puedo cambiar o cancelar mi pedido?', r: 'Sí, hasta 48 horas antes de la entrega. Después ya hemos empezado a prepararlo.' }
  ]
};

const categorias = [
  { id: 'tartas', nombre: 'Tartas', desc: 'Enteras, por encargo, en tres tamaños.', orden: 1 },
  { id: 'dulces', nombre: 'Dulces y cajas', desc: 'Para regalar o para el café.', orden: 2 },
  { id: 'ingredientes', nombre: 'Ingredientes', desc: 'Lo mismo que usamos en el obrador.', orden: 3 },
  { id: 'utensilios', nombre: 'Utensilios', desc: 'Moldes, mangas y herramientas.', orden: 4 }
];

let n = 0;
const p = (cat, nombre, precio, desc, extra = {}) => ({
  id: 'p' + (++n), slug: '', cat, nombre, precio, desc, descLarga: '', etiquetas: [], alergenos: [],
  tamanos: false, fresco: false, destacado: false, activo: true, imagen: '', arte: ['tarta', {}], ...extra
});

const productos = [
  p('tartas', 'Red velvet', 32, 'Bizcocho de cacao, frosting de queso crema y frutos rojos.', { tamanos: true, fresco: true, destacado: true, etiquetas: ['La más pedida'], alergenos: ['gluten', 'huevo', 'lácteos'], arte: ['tarta', { cobertura: '#fbeee4', topping: '#8e2430', crema: '#fff', deco: 'frutos' }] }),
  p('tartas', 'Fresas y nata', 28, 'Bizcocho genovés, nata montada y fresas de la Vega.', { tamanos: true, fresco: true, destacado: true, etiquetas: ['Temporada'], alergenos: ['gluten', 'huevo', 'lácteos'], arte: ['tarta', { cobertura: '#fff', topping: '#f1e3dc', deco: 'fresas', goteado: false }] }),
  p('tartas', 'Tres chocolates', 34, 'Chocolate negro, ganache con leche y mousse de blanco.', { tamanos: true, fresco: true, alergenos: ['gluten', 'huevo', 'lácteos', 'soja'], arte: ['tarta', { cobertura: '#7a4330', topping: '#3d1f17', crema: '#c58a64', deco: 'chocolate' }] }),
  p('tartas', 'Tarta de queso', 30, 'Al horno, cremosa por dentro, con base de galleta.', { tamanos: true, fresco: true, destacado: true, alergenos: ['gluten', 'huevo', 'lácteos'], arte: ['cheesecake', { top: '#c98a4a' }] }),
  p('tartas', 'Cumpleaños de vainilla', 36, 'Vainilla y frambuesa con buttercream, velas y dedicatoria.', { tamanos: true, fresco: true, etiquetas: ['Personalizable'], alergenos: ['gluten', 'huevo', 'lácteos'], arte: ['tarta', { cobertura: '#efe6d6', topping: '#b9895a', deco: 'velas' }] }),
  p('tartas', 'Pistacho y frambuesa', 38, 'Bizcocho de pistacho, crema de frambuesa y flores comestibles.', { tamanos: true, fresco: true, etiquetas: ['Nueva'], alergenos: ['gluten', 'huevo', 'lácteos', 'frutos secos'], arte: ['tarta', { cobertura: '#d9e2c4', topping: '#b04a5a', crema: '#fff', deco: 'flores' }] }),
  p('tartas', 'Galleta caramelizada', 33, 'Bizcocho de canela, crema de galleta y caramelo.', { tamanos: true, fresco: true, alergenos: ['gluten', 'huevo', 'lácteos'], arte: ['tarta', { cobertura: '#f0dcc0', topping: '#9a5a22', deco: 'oro' }] }),
  p('tartas', 'Limón sin gluten', 34, 'Bizcocho de almendra, crema de limón y merengue tostado.', { tamanos: true, fresco: true, etiquetas: ['Sin gluten'], alergenos: ['huevo', 'lácteos', 'frutos secos'], arte: ['tarta', { cobertura: '#f6ecc6', topping: '#fffaf0', deco: 'oro' }] }),

  p('dulces', 'Caja de 6 cupcakes', 18, 'Vainilla, red velvet, chocolate, limón, galleta y pistacho.', { fresco: true, alergenos: ['gluten', 'huevo', 'lácteos'], arte: ['cupcakes', { crema: ['#efe0d0', '#fbf5ec', '#dcd3b8'] }] }),
  p('dulces', 'Caja de 12 macarons', 21, 'Almendra y rellenos de temporada. Sin gluten.', { fresco: true, destacado: true, alergenos: ['huevo', 'lácteos', 'frutos secos'], arte: ['macarons', { colores: ['#e7cfc4', '#d6dcc2', '#efe0bd', '#d8c8b8', '#c9d3d6', '#e2c3b8'] }] }),
  p('dulces', 'Galletas decoradas, 8 u.', 16, 'Mantequilla y glasa real, con nombre o temática.', { fresco: true, etiquetas: ['Personalizable'], alergenos: ['gluten', 'huevo', 'lácteos'], arte: ['galletas', { glaseado: '#f3ebe0' }] }),
  p('dulces', 'Cookies gruesas, 4 u.', 12, 'Crujientes por fuera, tiernas por dentro, con chocolate negro.', { fresco: true, alergenos: ['gluten', 'huevo', 'lácteos', 'soja'], arte: ['galletas', { color: '#b98048', glaseado: '#e6d2a8' }] }),

  p('ingredientes', 'Chocolate de cobertura 70 %', 9.9, 'Pistoles de chocolate negro de origen, 500 g.', { destacado: true, alergenos: ['soja'], arte: ['tableta', { texto: '70%', envoltorio: '#e8dccb' }] }),
  p('ingredientes', 'Chocolate blanco 33 %', 8.9, 'Pistoles con vainilla natural, 500 g.', { alergenos: ['lácteos', 'soja'], arte: ['tableta', { color: '#efe3cc', envoltorio: '#d6dcc2', texto: '33%' }] }),
  p('ingredientes', 'Harina de repostería', 3.5, 'Harina floja T45, 1 kg.', { alergenos: ['gluten'], arte: ['saco', { texto: 'Harina', etiqueta: '#3b2a22' }] }),
  p('ingredientes', 'Harina de almendra', 7.9, 'Almendra marcona molida extrafina, 500 g.', { etiquetas: ['Sin gluten'], alergenos: ['frutos secos'], arte: ['saco', { color: '#efe0c8', etiqueta: '#6b6a3a', texto: 'Almendra' }] }),
  p('ingredientes', 'Colorantes en gel, 5 u.', 14.5, 'Rojo, amarillo, verde, azul y violeta.', { arte: ['botes', { colores: ['#a8323e', '#d39a3a', '#5b7a4a', '#3f5f7f', '#6c4a7a'] }] }),
  p('ingredientes', 'Fondant blanco, 1 kg', 8.5, 'Pasta de azúcar elástica, sabor vainilla.', { arte: ['fondant', { colores: ['#fff', '#fff', '#fff'] }] }),
  p('ingredientes', 'Pasta de vainilla', 12.9, 'Con semillas de vaina de Madagascar, 100 g.', { arte: ['tarro', { contenido: '#3d2416', texto: 'Vainilla' }] }),
  p('ingredientes', 'Crema de pistacho', 15.9, 'Pistacho tostado, sin azúcar añadido, 200 g.', { alergenos: ['frutos secos'], arte: ['tarro', { contenido: '#8a9a5a', texto: 'Pistacho' }] }),

  p('utensilios', 'Molde desmontable 20 cm', 13.9, 'Acero antiadherente, hasta 230 °C.', { arte: ['molde', {}] }),
  p('utensilios', 'Molde bundt', 24.9, 'Aluminio fundido, 2,4 litros.', { arte: ['molde', { tipo: 'bundt', color: '#c4a46a' }] }),
  p('utensilios', 'Manga y 6 boquillas', 11.5, 'Manga de silicona y boquillas de acero.', { arte: ['manga', { color: '#e8dccb' }] }),
  p('utensilios', 'Rodillo y cortadores', 9.9, 'Rodillo de haya y seis cortadores.', { arte: ['rodillo', {}] })
];

const servicios = [
  { id: 's1', nombre: 'Mesas dulces', desde: 8, unidad: 'por invitado', porPersona: true, arte: 'mesaDulce', activo: true,
    desc: 'Tarta principal, pequeños dulces y montaje en tu espacio, con la temática y los colores que quieras.',
    incluye: ['Diseño según tu fiesta', 'Montaje y recogida', 'Desde 20 invitados'] },
  { id: 's2', nombre: 'Cumpleaños', desde: 65, unidad: 'el pack', porPersona: false, arte: 'globos', activo: true,
    desc: 'Tarta temática, galletas con nombre y piruletas de bizcocho para los invitados.',
    incluye: ['Tarta de 15 raciones', '12 galletas decoradas', 'Velas y topper'] },
  { id: 's3', nombre: 'Bodas', desde: 6.5, unidad: 'por ración', porPersona: true, arte: 'anillos', activo: true,
    desc: 'Tarta nupcial de varios pisos, cata de sabores y entrega en la finca.',
    incluye: ['Cata para dos', 'Entrega y montaje', 'Reserva con señal del 30 %'] },
  { id: 's4', nombre: 'Comuniones y bautizos', desde: 120, unidad: 'el pack', porPersona: false, arte: 'cupcakes', activo: true,
    desc: 'Tarta, detalles para los invitados y una mesa dulce sencilla.',
    incluye: ['Tarta de 25 raciones', '30 detalles', 'Personalización'] },
  { id: 's5', nombre: 'Talleres', desde: 35, unidad: 'por persona', porPersona: true, arte: 'rodillo', activo: true,
    desc: 'Tres horas en el obrador aprendiendo cupcakes, galletas decoradas o tartas.',
    incluye: ['Ingredientes incluidos', 'Te llevas lo que hagas', 'De 4 a 10 personas'] },
  { id: 's6', nombre: 'Empresas', desde: 4, unidad: 'por persona', porPersona: true, arte: 'empresa', activo: true,
    desc: 'Desayunos de trabajo, regalos de empresa y galletas con vuestro logo.',
    incluye: ['Factura a empresa', 'Packaging propio', 'Pedidos periódicos'] }
];

const configurador = {
  bizcocho: [
    { id: 'vainilla', nombre: 'Vainilla', precio: 0, color: '#f1d49b' },
    { id: 'chocolate', nombre: 'Chocolate', precio: 2, color: '#6b3a28' },
    { id: 'redvelvet', nombre: 'Red velvet', precio: 3, color: '#a3283b' },
    { id: 'zanahoria', nombre: 'Zanahoria', precio: 2, color: '#d99350' },
    { id: 'limon', nombre: 'Limón', precio: 1, color: '#f4e08a' }
  ],
  relleno: [
    { id: 'quesocrema', nombre: 'Queso crema', precio: 0, color: '#fff6ee' },
    { id: 'ganache', nombre: 'Ganache', precio: 2, color: '#5a2e22' },
    { id: 'frambuesa', nombre: 'Frambuesa', precio: 2, color: '#b8435a' },
    { id: 'dulceleche', nombre: 'Dulce de leche', precio: 2, color: '#c58a50' },
    { id: 'pistacho', nombre: 'Pistacho', precio: 4, color: '#a5b27a' }
  ],
  cobertura: [
    { id: 'blanco', nombre: 'Blanco roto', precio: 0, color: '#fbf6ee', topping: '#d8c3a0' },
    { id: 'crema', nombre: 'Mantequilla', precio: 0, color: '#f1e2c2', topping: '#9a5a22' },
    { id: 'salvia', nombre: 'Salvia', precio: 0, color: '#d6dcc4', topping: '#fbf6ee' },
    { id: 'rosa', nombre: 'Rosa palo', precio: 0, color: '#ecd3cc', topping: '#8e2430' },
    { id: 'choco', nombre: 'Chocolate', precio: 2, color: '#7a4330', topping: '#3d1f17' }
  ],
  tamano: [
    { id: '8', nombre: '8 raciones', precio: 34, pisos: 1 },
    { id: '15', nombre: '15 raciones', precio: 52, pisos: 1 },
    { id: '25', nombre: '25 raciones, 2 pisos', precio: 85, pisos: 2 },
    { id: '40', nombre: '40 raciones, 3 pisos', precio: 130, pisos: 3 }
  ],
  extras: [
    { id: 'flores', nombre: 'Flores comestibles', precio: 6, deco: 'flores' },
    { id: 'fresas', nombre: 'Fruta fresca', precio: 5, deco: 'fresas' },
    { id: 'oro', nombre: 'Pan de oro', precio: 7, deco: 'oro' },
    { id: 'velas', nombre: 'Velas', precio: 3, deco: 'velas' },
    { id: 'goteo', nombre: 'Goteo', precio: 4 },
    { id: 'topper', nombre: 'Topper con nombre', precio: 8 }
  ],
  dietas: [
    { id: 'singluten', nombre: 'Sin gluten', precio: 4 },
    { id: 'sinlactosa', nombre: 'Sin lactosa', precio: 4 },
    { id: 'vegana', nombre: 'Vegana', precio: 6 }
  ]
};

module.exports = { ajustes, categorias, productos, servicios, configurador, pedidos: [], presupuestos: [], mensajes: [] };
