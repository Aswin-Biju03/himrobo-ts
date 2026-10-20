import type { NextRequest } from 'next/server';
import { servePage } from '../../lib/pages';

export const dynamic = 'force-dynamic';

export function GET(request: NextRequest): Response {
  return servePage(request, 'terms-of-use.html');
}
