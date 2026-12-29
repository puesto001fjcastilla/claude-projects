// Servidor local para ver portfolio-javi en el ordenador. No hace falta al publicar.
const http = require('http'), fs = require('fs'), path = require('path');
const raiz = path.join(__dirname, '..', 'portfolio-javi');
const tipos = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.svg': 'image/svg+xml', '.jpg': 'image/jpeg', '.webp': 'image/webp', '.css': 'text/css; charset=utf-8', '.woff2': 'font/woff2' };
http.createServer((req, res) => {
  let ruta;
  try { ruta = path.join(raiz, decodeURIComponent(req.url.split('?')[0])); } catch { res.writeHead(400).end(); return; }
  if (ruta.endsWith(path.sep)) ruta += 'index.html';
  if (!ruta.startsWith(raiz + path.sep)) { res.writeHead(403).end(); return; }
  fs.readFile(ruta, (error, datos) => {
    if (error) { res.writeHead(404).end('No encontrado'); return; }
    res.writeHead(200, { 'Content-Type': tipos[path.extname(ruta)] || 'application/octet-stream', 'Cache-Control': 'no-store' }).end(datos);
  });
}).listen(4173, '127.0.0.1', () => console.log('http://localhost:4173'));
