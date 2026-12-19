import { describe, expect, it } from 'vitest';
import { verifyResearchPackBaseline } from '../src/v2-pack-baseline.js';

describe('dsh-research-pack v2 baseline alignment', () => {
  it('flags plugins missing REP v1 or 0.3.0 compatibility', () => {
    const res = verifyResearchPackBaseline([
      { name: 'dsh-cite-verify', dshRange: '>=0.2.1 <0.4.0-0 || 0.3.0', repVersion: 'v1' },
      { name: 'dsh-legacy', dshRange: '^0.1.7', repVersion: 'v0' },
    ]);
    expect(res.aligned).toBe(false);
    expect(res.misaligned).toEqual(['dsh-legacy']);
  });
});
