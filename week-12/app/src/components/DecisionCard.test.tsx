// The display shows the three outputs of the contract (README 3.2, SC5): Available /
// Unavailable, the reasonCode and the message. Rendered to static HTML (react-dom/server),
// so no browser or extra test package is needed.

import { describe, expect, test } from 'vitest';
import { renderToStaticMarkup } from 'react-dom/server';
import DecisionCard from './DecisionCard';
import { checkAvailability, contractRequest } from '../contract/availability';

describe('DecisionCard shows the decision it is given', () => {
  test('T1 on the card: Available, isAvailable true, reasonCode available, the message', () => {
    const result = checkAvailability(contractRequest('11:30', 60));
    const html = renderToStaticMarkup(<DecisionCard result={result} />);
    expect(html).toContain('>Available<');
    expect(html).toContain('data-testid="isAvailable">true<');
    expect(html).toContain('data-testid="reasonCode">available<');
    expect(html).toContain(result.message);
  });

  test('T2 on the card: Unavailable, isAvailable false, reasonCode overlap, the message', () => {
    const result = checkAvailability(contractRequest('10:30', 60));
    const html = renderToStaticMarkup(<DecisionCard result={result} />);
    expect(html).toContain('>Unavailable<');
    expect(html).toContain('data-testid="isAvailable">false<');
    expect(html).toContain('data-testid="reasonCode">overlap<');
    expect(html).toContain(result.message);
  });
});
