// Shared helper: serve a captured page from content/ byte-identically.
// Requests carrying ?_rsc=... get a 404 to make the router fall back to full-page navigation.
// Includes ETag, 304 Not Modified validation, and high-performance in-memory caching.
import fs from 'node:fs';
import path from 'node:path';
import type { NextRequest } from 'next/server';

const CONTENT_DIR = path.join(process.cwd(), 'content');

interface CachedPage {
  html: Buffer;
  etag: string;
  mtimeMs: number;
}
const PAGE_CACHE = new Map<string, CachedPage>();

export function servePage(request: Request | NextRequest, file: string, status: number = 200): Response {
  const url = new URL(request.url);
  if (url.searchParams.has('_rsc')) {
    return new Response('Not found', {
      status: 404,
      headers: { 'content-type': 'text/plain; charset=utf-8' },
    });
  }

  const filePath = path.join(CONTENT_DIR, file);
  if (!fs.existsSync(filePath)) {
    return new Response('File not found', { status: 404 });
  }

  const stat = fs.statSync(filePath);
  let cached = PAGE_CACHE.get(filePath);

  if (!cached || cached.mtimeMs !== stat.mtimeMs) {
    const html = fs.readFileSync(filePath);
    const etag = `W/"${stat.size.toString(16)}-${Math.floor(stat.mtimeMs).toString(16)}"`;
    cached = { html, etag, mtimeMs: stat.mtimeMs };
    PAGE_CACHE.set(filePath, cached);
  }

  const ifNoneMatch = request.headers.get('if-none-match');
  if (ifNoneMatch === cached.etag) {
    return new Response(null, {
      status: 304,
      headers: {
        'etag': cached.etag,
        'cache-control': 'public, max-age=0, must-revalidate',
      },
    });
  }

  return new Response(new Uint8Array(cached.html), {
    status,
    headers: {
      'content-type': 'text/html; charset=utf-8',
      'etag': cached.etag,
      'cache-control': 'public, max-age=0, must-revalidate',
    },
  });
}
