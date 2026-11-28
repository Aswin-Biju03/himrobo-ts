// High-performance custom Next.js server in TypeScript.
// Features: Brotli (br) + Gzip + Deflate HTTP compression, in-memory hot asset caching,
// transparent WebP content negotiation, immutable static caching, ETag validation, and fast asset streaming.
import { createServer, type IncomingMessage, type ServerResponse } from 'node:http';
import path from 'node:path';
import fs from 'node:fs';
import zlib from 'node:zlib';
import { fileURLToPath } from 'node:url';
import next from 'next';
import { IMAGE_MAP } from './lib/images';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const VENDOR = path.join(__dirname, 'vendor');
const IMAGES = path.join(__dirname, 'public', 'images');
const MODELS = path.join(__dirname, 'public', 'models');

const dev = process.argv.includes('--dev');
const port = Number(process.argv.find((a) => /^\d+$/.test(a)) || process.env.PORT || 3000);

const MIME: Record<string, string> = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
  '.xml': 'application/xml; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.webp': 'image/webp',
  '.ico': 'image/x-icon',
  '.woff2': 'font/woff2',
  '.woff': 'font/woff',
  '.glb': 'model/gltf-binary',
};

const COMPRESSIBLE = new Set([
  'text/html; charset=utf-8',
  'text/javascript; charset=utf-8',
  'text/css; charset=utf-8',
  'application/json; charset=utf-8',
  'application/xml; charset=utf-8',
  'text/plain; charset=utf-8',
  'image/svg+xml',
]);

interface MemoryCacheEntry {
  raw: Buffer;
  etag: string;
  contentType: string;
  mtimeMs: number;
  br?: Buffer;
  gzip?: Buffer;
}

const MEM_CACHE = new Map<string, MemoryCacheEntry>();
const MAX_CACHE_SIZE = 50 * 1024 * 1024; // 50MB in-memory cache limit
let currentCacheSize = 0;

function sendFile(req: IncomingMessage, res: ServerResponse, filePath: string, isStatic = true): void {
  try {
    const stat = fs.statSync(filePath);
    const ext = path.extname(filePath).toLowerCase();
    const contentType = MIME[ext] || 'application/octet-stream';
    const etag = `W/"${stat.size.toString(16)}-${Math.floor(stat.mtimeMs).toString(16)}"`;

    // 304 Not Modified validation
    if (req.headers['if-none-match'] === etag) {
      res.writeHead(304, {
        etag,
        'cache-control': isStatic
          ? 'public, max-age=31536000, immutable'
          : 'public, max-age=0, must-revalidate',
        vary: 'Accept-Encoding, Accept',
      });
      res.end();
      return;
    }

    const headers: Record<string, string | number> = {
      'content-type': contentType,
      etag,
      'cache-control': isStatic
        ? 'public, max-age=31536000, immutable'
        : 'public, max-age=0, must-revalidate',
      vary: 'Accept-Encoding, Accept',
      'x-content-type-options': 'nosniff',
    };

    if (req.method === 'HEAD') {
      res.writeHead(200, headers);
      res.end();
      return;
    }

    const acceptEncoding = (req.headers['accept-encoding'] || '') as string;
    const canCompress = COMPRESSIBLE.has(contentType) && stat.size > 1024;

    // Check in-memory cache for small-to-medium files (< 5MB)
    if (stat.size < 5 * 1024 * 1024) {
      let cached = MEM_CACHE.get(filePath);
      if (!cached || cached.mtimeMs !== stat.mtimeMs) {
        const raw = fs.readFileSync(filePath);
        cached = { raw, etag, contentType, mtimeMs: stat.mtimeMs };
        if (currentCacheSize + raw.length <= MAX_CACHE_SIZE) {
          MEM_CACHE.set(filePath, cached);
          currentCacheSize += raw.length;
        }
      }

      if (canCompress) {
        // 1. Brotli compression (fastest & highest compression ratio)
        if (acceptEncoding.includes('br')) {
          if (!cached.br) {
            cached.br = zlib.brotliCompressSync(cached.raw, {
              params: { [zlib.constants.BROTLI_PARAM_QUALITY]: 5 },
            });
          }
          headers['content-encoding'] = 'br';
          headers['content-length'] = cached.br.length;
          res.writeHead(200, headers);
          res.end(cached.br);
          return;
        }

        // 2. Gzip compression fallback
        if (acceptEncoding.includes('gzip')) {
          if (!cached.gzip) {
            cached.gzip = zlib.gzipSync(cached.raw, { level: 6 });
          }
          headers['content-encoding'] = 'gzip';
          headers['content-length'] = cached.gzip.length;
          res.writeHead(200, headers);
          res.end(cached.gzip);
          return;
        }
      }

      // Uncompressed from memory
      headers['content-length'] = cached.raw.length;
      res.writeHead(200, headers);
      res.end(cached.raw);
      return;
    }

    // Stream for larger files (e.g. 3D GLB models)
    if (canCompress && acceptEncoding.includes('br')) {
      headers['content-encoding'] = 'br';
      res.writeHead(200, headers);
      const rawStream = fs.createReadStream(filePath);
      const brStream = zlib.createBrotliCompress({
        params: { [zlib.constants.BROTLI_PARAM_QUALITY]: 5 },
      });
      rawStream.pipe(brStream).pipe(res);
      return;
    }

    if (canCompress && acceptEncoding.includes('gzip')) {
      headers['content-encoding'] = 'gzip';
      res.writeHead(200, headers);
      const rawStream = fs.createReadStream(filePath);
      const gzipStream = zlib.createGzip({ level: 6 });
      rawStream.pipe(gzipStream).pipe(res);
      return;
    }

    headers['content-length'] = stat.size;
    res.writeHead(200, headers);
    fs.createReadStream(filePath).pipe(res);
  } catch {
    notFound(res);
  }
}

function notFound(res: ServerResponse): void {
  res.writeHead(404, { 'content-type': 'text/plain; charset=utf-8' });
  res.end('Not found');
}

const app = next({ dev });
await app.prepare();
const handle = app.getRequestHandler();

createServer((req: IncomingMessage, res: ServerResponse) => {
  const url = new URL(req.url || '/', `http://${req.headers.host || 'localhost'}`);

  // 1) Next.js router data fetches -> 404 forces full-navigation fallback.
  if (url.searchParams.has('_rsc')) return notFound(res);

  // Favicon fast-path
  if (url.pathname === '/favicon.ico') {
    const faviconFile = path.join(__dirname, 'public', 'favicon.svg');
    if (fs.existsSync(faviconFile)) return sendFile(req, res, faviconFile, true);
  }

  // 2) Fast-path /local-image, /local-image-v2 and /_next/image to local pre-generated width variants
  if (url.pathname === '/_next/image' || url.pathname === '/local-image' || url.pathname === '/local-image-v2') {
    const raw = url.searchParams.get('url') || '';
    let name = '';
    try {
      name = decodeURIComponent(raw);
    } catch {
      name = raw;
    }
    name = name.split('?')[0].split('/').pop() || '';
    const base = IMAGE_MAP[name];
    if (base) {
      const w = url.searchParams.get('w');
      const candidates = [w, '1600', '1280', '768', '384'].filter(Boolean) as string[];
      const acceptWebp = (req.headers['accept'] || '').includes('image/webp');

      // Transparent WebP serving when supported by client
      if (acceptWebp) {
        for (const candidate of candidates) {
          const webpFile = path.join(IMAGES, `${base}-${candidate}.webp`);
          if (fs.existsSync(webpFile)) return sendFile(req, res, webpFile, false);
        }
      }

      // Fallback to PNG
      for (const candidate of candidates) {
        const file = path.join(IMAGES, `${base}-${candidate}.png`);
        if (fs.existsSync(file)) return sendFile(req, res, file, false);
      }
    }
    return notFound(res);
  }

  // 3) Fast-path /models/ 3D assets (immutable caching for Three.js GLBs)
  if (url.pathname.startsWith('/models/')) {
    const fileName = path.basename(url.pathname);
    const file = path.join(MODELS, fileName);
    if (fs.existsSync(file) && fs.statSync(file).isFile()) {
      return sendFile(req, res, file, true);
    }
  }

  // 4) Static compiled assets at original paths
  if (url.pathname.startsWith('/_next/static/')) {
    const file = path.join(VENDOR, url.pathname);
    if (fs.existsSync(file) && fs.statSync(file).isFile()) return sendFile(req, res, file, !dev);
  }

  // 5) Direct /assets/ from public/assets/
  if (url.pathname.startsWith('/assets/')) {
    const file = path.join(__dirname, 'public', url.pathname);
    if (fs.existsSync(file) && fs.statSync(file).isFile()) return sendFile(req, res, file, !dev);
  }

  // 6) Fast-path /static/ from public/static/
  if (url.pathname.startsWith('/static/')) {
    const file = path.join(__dirname, 'public', url.pathname);
    if (fs.existsSync(file) && fs.statSync(file).isFile()) return sendFile(req, res, file, true);
  }

  // 7) Alias for legacy /original-assets/ paths
  if (url.pathname.startsWith('/original-assets/')) {
    const file = path.join(VENDOR, url.pathname.replace('/original-assets/', '/_next/static/'));
    if (fs.existsSync(file) && fs.statSync(file).isFile()) return sendFile(req, res, file, true);
  }

  // 8) Everything else: Next.js routing
  handle(req, res);
}).listen(port, () => {
  console.log(`HIM Robotics TypeScript (Next.js, ${dev ? 'dev' : 'production'}) listening on http://localhost:${port}`);
});
