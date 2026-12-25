import { describe, expect, it } from 'vitest';
import { missionIdFromToken, shareToken } from '../src/lib/share';

describe('share-token validation', () => {
  it('round-trips valid tokens', () => {
    const id = 'example-mission';
    expect(missionIdFromToken(shareToken(id))).toBe(id);
  });

  it('rejects non-ASCII signatures with matching string length', () => {
    const token = shareToken('example-mission');
    const dot = token.lastIndexOf('.');
    const invalid = token.slice(0, dot + 1) + '\u00e9'.repeat(token.length - dot - 1);
    expect(missionIdFromToken(invalid)).toBeNull();
  });

  it('rejects an incorrect ASCII signature', () => {
    const token = shareToken('example-mission');
    const dot = token.lastIndexOf('.');
    const signature = token.slice(dot + 1);
    const first = signature[0] === 'A' ? 'B' : 'A';
    expect(missionIdFromToken(token.slice(0, dot + 1) + first + signature.slice(1))).toBeNull();
  });
});
