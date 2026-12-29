/* Catálogo de ejemplo. Precios y productos editables aquí. */
const TAMANOS_TARTA = [
  { id: '6', nombre: '6 raciones', factor: 1 },
  { id: '10', nombre: '10 raciones', factor: 1.55 },
  { id: '15', nombre: '15 raciones', factor: 2.2 }
];

const PRODUCTOS = [
  // TARTAS
  { id: 't1', cat: 'tartas', nombre: 'Tarta Red Velvet', precio: 32, etiquetas: ['Más vendida'], filtro: ['clasicas'],
    desc: 'Bizcocho aterciopelado de cacao con frosting de queso crema y frutos rojos.', tamanos: true, fresco: true,
    arte: ['tarta', { cobertura: '#fbeee4', topping: '#b3263e', crema: '#fff', deco: 'frutos' }] },
  { id: 't2', cat: 'tartas', nombre: 'Tarta de fresas y nata', precio: 28, etiquetas: ['Temporada'], filtro: ['frutales'],
    desc: 'Bizcocho genovés, nata montada y fresas de la Vega de Granada.', tamanos: true, fresco: true,
    arte: ['tarta', { cobertura: '#fff', topping: '#f6d3da', deco: 'fresas', goteado: false }] },
  { id: 't3', cat: 'tartas', nombre: 'Triple chocolate', precio: 34, etiquetas: [], filtro: ['chocolate'],
    desc: 'Bizcocho de chocolate negro, ganache de chocolate con leche y mousse de blanco.', tamanos: true, fresco: true,
    arte: ['tarta', { cobertura: '#7a4330', topping: '#3d1f17', crema: '#c58a64', deco: 'chocolate' }] },
  { id: 't4', cat: 'tartas', nombre: 'Cheesecake de la casa', precio: 30, etiquetas: ['Favorita'], filtro: ['clasicas'],
    desc: 'Cremosa, al horno, con base de galleta y coulis de frutos rojos.', tamanos: true, fresco: true,
    arte: ['cheesecake', {}] },
  { id: 't5', cat: 'tartas', nombre: 'Tarta de cumpleaños pastel', precio: 36, etiquetas: ['Personalizable'], filtro: ['fiesta'],
    desc: 'Vainilla y frambuesa con buttercream en tonos pastel, velas y dedicatoria.', tamanos: true, fresco: true,
    arte: ['tarta', { cobertura: '#cfe6f0', topping: '#f7b6c2', deco: 'velas' }] },
  { id: 't6', cat: 'tartas', nombre: 'Tarta de pistacho y frambuesa', precio: 38, etiquetas: ['Nueva'], filtro: ['frutales'],
    desc: 'Bizcocho de pistacho, crema de frambuesa y acabado con flores comestibles.', tamanos: true, fresco: true,
    arte: ['tarta', { cobertura: '#d9e8c8', topping: '#e98aa0', crema: '#fff', deco: 'flores' }] },
  { id: 't7', cat: 'tartas', nombre: 'Tarta Lotus', precio: 33, etiquetas: [], filtro: ['clasicas'],
    desc: 'Bizcocho de canela, crema de galleta caramelizada y goteo de caramelo.', tamanos: true, fresco: true,
    arte: ['tarta', { cobertura: '#f3e0c4', topping: '#b46a2a', deco: 'oro' }] },
  { id: 't8', cat: 'tartas', nombre: 'Tarta sin gluten de limón', precio: 34, etiquetas: ['Sin gluten'], filtro: ['frutales'],
    desc: 'Bizcocho de almendra, crema de limón y merengue tostado.', tamanos: true, fresco: true,
    arte: ['tarta', { cobertura: '#fff3c4', topping: '#fffaf0', deco: 'oro' }] },

  // DULCES
  { id: 'd1', cat: 'dulces', nombre: 'Caja de 6 cupcakes', precio: 18, etiquetas: ['Regalo'], filtro: ['cajas'],
    desc: 'Sabores variados: vainilla, red velvet, chocolate, limón, Oreo y pistacho.', fresco: true,
    arte: ['cupcakes', { crema: ['#f6c1cc', '#fbeee4', '#c9e2c1'] }] },
  { id: 'd2', cat: 'dulces', nombre: 'Caja de 12 macarons', precio: 21, etiquetas: ['Más vendida'], filtro: ['cajas'],
    desc: 'Macarons de almendra con rellenos de temporada. Sin gluten.', fresco: true,
    arte: ['macarons', {}] },
  { id: 'd3', cat: 'dulces', nombre: 'Galletas decoradas (8 u.)', precio: 16, etiquetas: ['Personalizable'], filtro: ['galletas'],
    desc: 'Galletas de mantequilla con glasa real. Se personalizan con nombre o temática.', fresco: true,
    arte: ['galletas', { glaseado: '#f6d3da' }] },
  { id: 'd4', cat: 'dulces', nombre: 'Cookies New York (4 u.)', precio: 12, etiquetas: [], filtro: ['galletas'],
    desc: 'Gruesas, crujientes por fuera y tiernas por dentro, con chocolate belga.', fresco: true,
    arte: ['galletas', { color: '#c58a50', glaseado: '#f3d9a6' }] },
  { id: 'd5', cat: 'dulces', nombre: 'Box desayuno dulce', precio: 29, etiquetas: ['Regalo'], filtro: ['cajas'],
    desc: 'Mini tarta, 2 cupcakes, 4 macarons y galletas. Ideal para sorprender a domicilio.', fresco: true,
    arte: ['macarons', { colores: ['#f3d9a6', '#f7b6c2', '#fbeee4', '#c9e2c1', '#f7b6c2', '#f3d9a6'] }] },

  // INGREDIENTES
  { id: 'i1', cat: 'ingredientes', nombre: 'Chocolate de cobertura 70%', precio: 9.9, etiquetas: ['Profesional'], filtro: ['chocolate'],
    desc: 'Pistoles de chocolate negro de origen, 500 g. Perfecto para templar y ganaches.',
    arte: ['tableta', { texto: '70%' }] },
  { id: 'i2', cat: 'ingredientes', nombre: 'Chocolate blanco 33%', precio: 8.9, etiquetas: [], filtro: ['chocolate'],
    desc: 'Pistoles de chocolate blanco con vainilla natural, 500 g.',
    arte: ['tableta', { color: '#f3e6cf', envoltorio: '#c9e2c1', texto: '33%' }] },
  { id: 'i3', cat: 'ingredientes', nombre: 'Harina de repostería T45', precio: 3.5, etiquetas: [], filtro: ['basicos'],
    desc: 'Harina floja de fuerza baja, 1 kg. Bizcochos esponjosos garantizados.',
    arte: ['saco', { texto: 'Harina T45' }] },
  { id: 'i4', cat: 'ingredientes', nombre: 'Harina de almendra', precio: 7.9, etiquetas: ['Sin gluten'], filtro: ['basicos'],
    desc: 'Almendra marcona molida extrafina, 500 g. Para macarons y bizcochos sin gluten.',
    arte: ['saco', { color: '#f1dfc4', etiqueta: '#6f8f5a', texto: 'Almendra' }] },
  { id: 'i5', cat: 'ingredientes', nombre: 'Pack colorantes en gel (5)', precio: 14.5, etiquetas: ['Más vendida'], filtro: ['decoracion'],
    desc: 'Rojo, amarillo, verde, azul y violeta. Concentrados, no alteran la textura.',
    arte: ['botes', {}] },
  { id: 'i6', cat: 'ingredientes', nombre: 'Fondant blanco 1 kg', precio: 8.5, etiquetas: [], filtro: ['decoracion'],
    desc: 'Pasta de azúcar elástica y fácil de estirar, sabor vainilla.',
    arte: ['fondant', { colores: ['#fff', '#fff', '#fff'] }] },
  { id: 'i7', cat: 'ingredientes', nombre: 'Pack fondant pastel (3×250 g)', precio: 9.5, etiquetas: [], filtro: ['decoracion'],
    desc: 'Rosa, azul y crema. Para cubrir y modelar.',
    arte: ['fondant', {}] },
  { id: 'i8', cat: 'ingredientes', nombre: 'Pasta de vainilla Bourbon', precio: 12.9, etiquetas: ['Profesional'], filtro: ['aromas'],
    desc: 'Con semillas de vaina de Madagascar, 100 g. Aroma intenso.',
    arte: ['tarro', { contenido: '#3d2416', texto: 'Vainilla' }] },
  { id: 'i9', cat: 'ingredientes', nombre: 'Crema de pistacho 100%', precio: 15.9, etiquetas: [], filtro: ['aromas'],
    desc: 'Pistacho puro tostado, sin azúcar añadido, 200 g.',
    arte: ['tarro', { contenido: '#8fae5e', texto: 'Pistacho' }] },
  { id: 'i10', cat: 'ingredientes', nombre: 'Sprinkles "Boutique"', precio: 5.9, etiquetas: ['Nueva'], filtro: ['decoracion'],
    desc: 'Mezcla de perlas, corazones y confeti en rosa, blanco y oro, 90 g.',
    arte: ['tarro', { contenido: '#f7b6c2', tapa: '#e8c66a', texto: 'Sprinkles' }] },

  // UTENSILIOS
  { id: 'u1', cat: 'utensilios', nombre: 'Molde desmontable 20 cm', precio: 13.9, etiquetas: [], filtro: ['moldes'],
    desc: 'Acero antiadherente con cierre de palanca. Apto para horno hasta 230 °C.',
    arte: ['molde', {}] },
  { id: 'u2', cat: 'utensilios', nombre: 'Molde Bundt', precio: 24.9, etiquetas: ['Profesional'], filtro: ['moldes'],
    desc: 'Aluminio fundido para bundt cakes perfectos, 2,4 L.',
    arte: ['molde', { tipo: 'bundt', color: '#d4ad5f' }] },
  { id: 'u3', cat: 'utensilios', nombre: 'Kit manga + 6 boquillas', precio: 11.5, etiquetas: ['Más vendida'], filtro: ['decorar'],
    desc: 'Manga reutilizable de silicona y boquillas de acero (estrella, lisa, pétalo…).',
    arte: ['manga', {}] },
  { id: 'u4', cat: 'utensilios', nombre: 'Batidora de varillas', precio: 49, etiquetas: [], filtro: ['electro'],
    desc: '5 velocidades, varillas y ganchos de acero. En rosa empolvado.',
    arte: ['batidora', {}] },
  { id: 'u5', cat: 'utensilios', nombre: 'Rodillo y cortadores', precio: 9.9, etiquetas: [], filtro: ['decorar'],
    desc: 'Rodillo de haya y 6 cortadores de galletas de temática fiesta.',
    arte: ['rodillo', {}] }
];

const FILTROS = {
  tartas: { clasicas: 'Clásicas', frutales: 'Frutales', chocolate: 'Chocolate', fiesta: 'Fiesta' },
  dulces: { cajas: 'Cajas regalo', galletas: 'Galletas' },
  ingredientes: { chocolate: 'Chocolate', basicos: 'Básicos', decoracion: 'Decoración', aromas: 'Aromas y cremas' },
  utensilios: { moldes: 'Moldes', decorar: 'Decorar', electro: 'Electro' }
};

/* Configurador de tarta a medida */
const CONFIG_MEDIDA = {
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
    { id: 'frambuesa', nombre: 'Frambuesa', precio: 2, color: '#d6566f' },
    { id: 'dulceleche', nombre: 'Dulce de leche', precio: 2, color: '#c58a50' },
    { id: 'pistacho', nombre: 'Pistacho', precio: 4, color: '#a5c27a' }
  ],
  cobertura: [
    { id: 'rosa', nombre: 'Rosa empolvado', precio: 0, color: '#f6d3da', topping: '#c2456b' },
    { id: 'blanco', nombre: 'Blanco roto', precio: 0, color: '#fffaf4', topping: '#e8c66a' },
    { id: 'azul', nombre: 'Azul cielo', precio: 0, color: '#cfe6f0', topping: '#f7b6c2' },
    { id: 'verde', nombre: 'Verde salvia', precio: 0, color: '#d6e4cc', topping: '#fffaf4' },
    { id: 'choco', nombre: 'Chocolate', precio: 2, color: '#7a4330', topping: '#3d1f17' }
  ],
  tamano: [
    { id: '8', nombre: '8 raciones', precio: 34, pisos: 1 },
    { id: '15', nombre: '15 raciones', precio: 52, pisos: 1 },
    { id: '25', nombre: '25 raciones · 2 pisos', precio: 85, pisos: 2 },
    { id: '40', nombre: '40 raciones · 3 pisos', precio: 130, pisos: 3 }
  ],
  extras: [
    { id: 'flores', nombre: 'Flores comestibles', precio: 6, deco: 'flores' },
    { id: 'fresas', nombre: 'Fruta fresca', precio: 5, deco: 'fresas' },
    { id: 'oro', nombre: 'Detalles en oro', precio: 7, deco: 'oro' },
    { id: 'velas', nombre: 'Velas', precio: 3, deco: 'velas' },
    { id: 'goteo', nombre: 'Goteo (drip)', precio: 4 },
    { id: 'topper', nombre: 'Topper con nombre', precio: 8 }
  ]
};

/* Servicios de celebraciones (presupuesto) */
const SERVICIOS = [
  { id: 's1', nombre: 'Mesa dulce', desde: 8, unidad: 'por invitado', arte: 'mesaDulce',
    desc: 'Tarta principal, cupcakes, macarons, galletas y decoración montada en tu espacio.',
    incluye: ['Diseño según tu temática', 'Montaje y recogida', 'Mínimo 20 invitados'] },
  { id: 's2', nombre: 'Cumpleaños y fiestas infantiles', desde: 65, unidad: 'pack', arte: 'globos',
    desc: 'Tarta temática, piruletas de bizcocho y galletas con el nombre del cumpleañero.',
    incluye: ['Tarta de 15 raciones', '12 galletas personalizadas', 'Velas y topper'] },
  { id: 's3', nombre: 'Bodas', desde: 6.5, unidad: 'por ración', arte: 'anillos',
    desc: 'Tarta nupcial de varios pisos, prueba de sabores y entrega en la finca.',
    incluye: ['Cata para 2 personas', 'Entrega y montaje', 'Señal del 30%'] },
  { id: 's4', nombre: 'Comuniones y bautizos', desde: 120, unidad: 'pack', arte: 'cupcakes',
    desc: 'Tarta, detalles para invitados en bolsita y mesa dulce en tonos suaves.',
    incluye: ['Tarta de 25 raciones', '30 detalles para invitados', 'Personalización'] },
  { id: 's5', nombre: 'Talleres de repostería', desde: 35, unidad: 'por persona', arte: 'rodillo',
    desc: 'Clases de 3 horas en el obrador: cupcakes, galletas decoradas o tartas drip.',
    incluye: ['Ingredientes incluidos', 'Te llevas lo que hagas', 'Grupos de 4 a 10'] },
  { id: 's6', nombre: 'Empresas y eventos', desde: 4, unidad: 'por persona', arte: 'empresa',
    desc: 'Coffee breaks, regalos corporativos y galletas con el logo de tu marca.',
    incluye: ['Factura a empresa', 'Packaging personalizado', 'Pedidos recurrentes'] }
];
