import { describe, expect, it } from 'vitest';
import { isValidKindTopic, validateKindTopic } from './validateKindTopic';

describe('isValidKindTopic', () => {
  it('accepts valid kind-topic pairs', () => {
    expect(isValidKindTopic('NEWS', 'GENERAL')).toBe(true);
    expect(isValidKindTopic('NEWS', 'POLICY')).toBe(true);
    expect(isValidKindTopic('STORY', 'CULTURE')).toBe(true);
    expect(isValidKindTopic('STORY', 'REPORTAGE')).toBe(true);
    expect(isValidKindTopic('INTEGRATION', 'EXPORT_MARKET')).toBe(true);
    expect(isValidKindTopic('INTEGRATION', 'DIGITAL')).toBe(true);
  });

  it('rejects mismatched kind-topic pairs', () => {
    expect(isValidKindTopic('NEWS', 'CULTURE')).toBe(false);
    expect(isValidKindTopic('STORY', 'POLICY')).toBe(false);
    expect(isValidKindTopic('INTEGRATION', 'JOURNEY')).toBe(false);
  });
});

describe('validateKindTopic hook', () => {
  it('throws APIError when topic does not belong to kind', () => {
    expect(() =>
      validateKindTopic({
        data: { kind: 'NEWS', topic: 'CULTURE' },
        originalDoc: undefined,
        operation: 'create',
        req: {} as never,
        collection: {} as never,
        context: {},
      }),
    ).toThrow(/không hợp lệ/);
  });

  it('clears marketCode when topic is not EXPORT_MARKET', () => {
    const result = validateKindTopic({
      data: { kind: 'INTEGRATION', topic: 'DIGITAL', marketCode: 'EU' },
      originalDoc: undefined,
      operation: 'create',
      req: {} as never,
      collection: {} as never,
      context: {},
    });
    expect(result?.marketCode).toBeNull();
  });
});
