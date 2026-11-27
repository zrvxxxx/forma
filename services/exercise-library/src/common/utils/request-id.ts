import { randomUUID } from 'node:crypto';
import type { IncomingHttpHeaders } from 'node:http';

export function resolveReqId(req: { headers: IncomingHttpHeaders }): string {
  const h = req.headers['x-request-id'];
  let id = Array.isArray(h) ? h[0] : h;

  if (!id) {
    id = randomUUID();
    req.headers['x-request-id'] = id;
  }

  return id;
}
