import fs from 'node:fs';
import path from 'node:path';
import type { NextRequest } from 'next/server';
import { IMAGE_MAP } from '../../lib/images';

export const dynamic = 'force-dynamic';

const IMAGES_DIR = path.join(process.cwd(), 'public', 'images');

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
    return new Response('Image not found', {
      status: 404,
    });
  }

  const width = searchParams.get('w') || '1600';
  const candidates = [width, '1600', '1280', '768', '384'];

  for (const candidate of candidates) {
    const candidatePath = path.join(IMAGES_DIR, `${base}-${candidate}.png`);
    if (fs.existsSync(candidatePath)) {
      const fileData = fs.readFileSync(candidatePath);
      return new Response(fileData, {
        status: 200,
        headers: {
          'content-type': 'image/png',
          'cache-control': 'public, max-age=31536000, immutable',
        },
      });
    }
  }

  return new Response('Image variant not found', {
    status: 404,
  });
}
