import fs from 'node:fs';
import path from 'node:path';
import type { NextRequest } from 'next/server';
import { IMAGE_MAP } from '../../lib/images';

export const dynamic = 'force-dynamic';

const IMAGES_DIR = path.join(process.cwd(), 'public', 'images');
const MEM_CACHE = new Map<string, { data: Buffer; contentType: string }>();

export async function GET(request: NextRequest): Promise<Response> {
  const { searchParams } = new URL(request.url);
  const raw = searchParams.get('url') || '';

  let name = '';
  try {
    name = decodeURIComponent(raw);
  } catch {
    name = raw;
  }

  name = name.split('?')[0].split('/').pop() || '';
  const base = IMAGE_MAP[name];

  if (!base) {
    return new Response('Image not found', { status: 404 });
  }

  const width = searchParams.get('w') || '1600';
  const candidates = [width, '1600', '1280', '768', '384'];
  const acceptWebp = (request.headers.get('accept') || '').includes('image/webp');

  for (const candidate of candidates) {
    // 1. Try WebP first if client supports it
    if (acceptWebp) {
      const webpName = `${base}-${candidate}.webp`;
      const cachedWebp = MEM_CACHE.get(webpName);
      if (cachedWebp) {
        return new Response(new Uint8Array(cachedWebp.data), {
          status: 200,
          headers: {
            'content-type': cachedWebp.contentType,
            'cache-control': 'public, max-age=31536000, immutable',
            'vary': 'Accept',
          },
        });
      }
      const webpPath = path.join(IMAGES_DIR, webpName);
      if (fs.existsSync(webpPath)) {
        const fileData = fs.readFileSync(webpPath);
        MEM_CACHE.set(webpName, { data: fileData, contentType: 'image/webp' });
        return new Response(new Uint8Array(fileData), {
          status: 200,
          headers: {
            'content-type': 'image/webp',
            'cache-control': 'public, max-age=31536000, immutable',
            'vary': 'Accept',
          },
        });
      }
    }

    // 2. Fallback to PNG
    const pngName = `${base}-${candidate}.png`;
    const cachedPng = MEM_CACHE.get(pngName);
    if (cachedPng) {
      return new Response(new Uint8Array(cachedPng.data), {
        status: 200,
        headers: {
          'content-type': cachedPng.contentType,
          'cache-control': 'public, max-age=31536000, immutable',
          'vary': 'Accept',
        },
      });
    }
    const pngPath = path.join(IMAGES_DIR, pngName);
    if (fs.existsSync(pngPath)) {
      const fileData = fs.readFileSync(pngPath);
      MEM_CACHE.set(pngName, { data: fileData, contentType: 'image/png' });
      return new Response(new Uint8Array(fileData), {
        status: 200,
        headers: {
          'content-type': 'image/png',
          'cache-control': 'public, max-age=31536000, immutable',
          'vary': 'Accept',
        },
      });
    }
  }

  return new Response('Image variant not found', { status: 404 });
}
