// R1 (SIS 05 risk register): every runtime dependency in package.json must be imported by the
// app. An unused runtime package (it was @supabase/supabase-js) brings code and advisories
// (ws, via @supabase/realtime-js) that nothing needs. Read through Vite, so no node:fs types.

import { describe, expect, test } from 'vitest';

const pkgText = Object.values(
  import.meta.glob('../package.json', { query: '?raw', import: 'default', eager: true }),
)[0] as string;
const sources = import.meta.glob(['./**/*.{ts,tsx}', '!./**/*.test.{ts,tsx}'], {
  query: '?raw',
  import: 'default',
  eager: true,
}) as Record<string, string>;

describe('R1: runtime dependencies are used', () => {
  const deps = Object.keys((JSON.parse(pkgText) as { dependencies?: Record<string, string> }).dependencies ?? {});
  const code = Object.values(sources).join('\n');

  test('R1 package.json lists at least the UI packages', () => {
    expect(deps).toEqual(expect.arrayContaining(['react', 'react-dom', 'lucide-react']));
  });

  test('R1 every runtime dependency is imported somewhere in src/', () => {
    const unused = deps.filter((d) => !code.includes(`from '${d}`));
    expect(unused).toEqual([]);
  });
});
