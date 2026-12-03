import type { IncomingHttpHeaders } from 'node:http';

import { describe, expect, it } from 'vitest';

import { resolveReqId } from './request-id.js';

describe('resolveReqId', () => {
  it('returns an existing x-request-id header', () => {
    const req = { headers: { 'x-request-id': 'abc' } as IncomingHttpHeaders };

    expect(resolveReqId(req)).toBe('abc');
  });

  it('uses the first value when the header is an array', () => {
    const req = {
      headers: { 'x-request-id': ['abc', 'def'] } as IncomingHttpHeaders,
    };

    expect(resolveReqId(req)).toBe('abc');
  });

  it('generates and stores an id when the header is missing', () => {
    const req = { headers: {} as IncomingHttpHeaders };

    const id = resolveReqId(req);

    expect(typeof id).toBe('string');
    expect(id.length).toBeGreaterThan(0);
    expect(req.headers['x-request-id']).toBe(id);
  });
});
