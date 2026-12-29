// Precios de la calculadora de presupuesto. Puedes cambiarlos desde el panel (Panel del portfolio.cmd) o aquí.
// Todos los importes son en euros y sin IVA. "semanas" es lo que añade cada cosa al plazo.
window.PRECIOS = {
  base: 250,              // web de hasta "paginasIncluidas" páginas, adaptada al móvil y publicada
  paginasIncluidas: 3,
  paginaExtra: 40,        // cada página más
  maxPaginas: 12,
  semanasBase: 1,
  semanasPorPagina: 0.15,
  margen: [0.9, 1.1],     // horquilla que se muestra: del 90 % al 110 % del cálculo
  extras: [
    {"id":"reservas","nombre":"Reservas con calendario","detalle":"Días libres y precio de la estancia","precio":150,"semanas":0.5},
    {"id":"citas","nombre":"Cita en línea","detalle":"Tus clientes eligen hueco en la semana","precio":120,"semanas":0.5},
    {"id":"carta","nombre":"Carta o catálogo","detalle":"Platos o productos con filtros","precio":90,"semanas":0.25},
    {"id":"panel","nombre":"Panel para editar","detalle":"Cambias textos, fotos y precios sin ayuda","precio":180,"semanas":0.5},
    {"id":"blog","nombre":"Blog o noticias","detalle":"Publicas novedades cuando quieras","precio":80,"semanas":0.25},
    {"id":"idioma","nombre":"Segundo idioma","detalle":"Toda la web también en inglés","porcentaje":20,"semanas":0.25},
    {"id":"textos","nombre":"Te escribo los textos","detalle":"A partir de una charla contigo","precio":60,"semanas":0}
  ],
  mantenimiento: 50       // euros al mes, opcional
};
