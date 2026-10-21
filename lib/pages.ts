// Shared helper: serve a captured page from content/ byte-identically.
// Requests carrying ?_rsc=... get a 404 to make the router fall back to full-page navigation.
// Includes ETag and 304 Not Modified validation for fast repeat views.
import fs from 'node:fs';
import path from 'node:path';
import type { NextRequest } from 'next/server';

const CONTENT_DIR = path.join(process.cwd(), 'content');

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
  const etag = `W/"${stat.size.toString(16)}-${Math.floor(stat.mtimeMs).toString(16)}"`;

  const ifNoneMatch = request.headers.get('if-none-match');
  if (ifNoneMatch === etag) {
    return new Response(null, {
      status: 304,
      headers: {
        'etag': etag,
        'cache-control': 'public, max-age=0, must-revalidate',
      },
    });
  }

  const html = fs.readFileSync(filePath);
  return new Response(html, {
    status,
    headers: {
      'content-type': 'text/html; charset=utf-8',
      'etag': etag,
      'cache-control': 'public, max-age=0, must-revalidate',
    },
  });
}
