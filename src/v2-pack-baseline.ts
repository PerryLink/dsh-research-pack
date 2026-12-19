export const RESEARCH_SUITE_TARGET_DSH = '0.3.0-rc.3';

/**
 * Validates that every bundled research plugin in the suite pack declares
 * REP v1 compatibility and targets the unified dsh 0.3.0-rc.3 baseline.
 */
export function verifyResearchPackBaseline(
  plugins: ReadonlyArray<{ name: string; dshRange: string; repVersion: string }>,
): { aligned: boolean; misaligned: string[] } {
  const misaligned = plugins
    .filter((p) => p.repVersion !== 'v1' || !p.dshRange.includes('0.3.0'))
    .map((p) => p.name);
  return { aligned: misaligned.length === 0, misaligned };
}
