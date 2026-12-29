// Servidor local mínimo (sin dependencias) solo para previsualizar la web.
// Imita a Vercel: URLs limpias (/privacidad -> privacidad.html), 404.html,
// compresión gzip del texto y caché larga para imágenes y fuentes.
const http = require('http'), fs = require('fs'), path = require('path'), zlib = require('zlib');
const root = __dirname, port = Number(process.env.PORT || 4321);
const types = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.jpeg': 'image/jpeg', '.jpg': 'image/jpeg', '.png': 'image/png', '.svg': 'image/svg+xml', '.ico': 'image/x-icon', '.webp': 'image/webp', '.avif': 'image/avif', '.woff2': 'font/woff2', '.xml': 'application/xml', '.txt': 'text/plain; charset=utf-8', '.webmanifest': 'application/manifest+json' };
const compressible = /\.(html|css|js|svg|xml|txt|webmanifest|json)$/;

function send(req, res, file, status = 200) {
  fs.readFile(file, (err, data) => {
    if (err) { res.writeHead(404); return res.end('404'); }
    const ext = path.extname(file);
    const headers = { 'Content-Type': types[ext] || 'application/octet-stream' };
    if (/^\/(img|fonts)\//.test(req.url)) headers['Cache-Control'] = 'public, max-age=31536000, immutable';
    if (compressible.test(ext) && /gzip/.test(req.headers['accept-encoding'] || '')) {
      headers['Content-Encoding'] = 'gzip';
      headers['Vary'] = 'Accept-Encoding';
      data = zlib.gzipSync(data);
    }
    res.writeHead(status, headers);
    res.end(data);
  });
}

http.createServer((req, res) => {
  let p = decodeURIComponent(req.url.split('?')[0]);
  if (p.endsWith('/')) p += 'index.html';
  let file = path.join(root, path.normalize(p));
  if (!file.startsWith(root)) { res.writeHead(403); return res.end(); }
  if (!path.extname(file) && fs.existsSync(file + '.html')) file += '.html';
  if (fs.existsSync(file) && fs.statSync(file).isFile()) return send(req, res, file);
  send(req, res, path.join(root, '404.html'), 404);
}).listen(port, () => console.log(`Isra Fisio en http://localhost:${port}`));
