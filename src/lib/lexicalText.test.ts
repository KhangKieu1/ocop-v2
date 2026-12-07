import { describe, expect, it } from 'vitest';
import { calculateReadingMinutes, lexicalToPlainText, textToLexical } from './lexicalText';

describe('textToLexical & lexicalToPlainText', () => {
  it('converts plain text paragraphs into Lexical JSON without interpreting HTML', () => {
    const input = 'Đoạn thứ nhất về Trà Tân Cương.\n\n<script>alert(1)</script> Đoạn thứ hai.';
    const lexical = textToLexical(input);

    expect(lexical.root.children).toHaveLength(2);
    expect(lexical.root.children[0]?.children[0]?.text).toBe('Đoạn thứ nhất về Trà Tân Cương.');
    expect(lexical.root.children[1]?.children[0]?.text).toBe(
      '<script>alert(1)</script> Đoạn thứ hai.',
    );

    const extracted = lexicalToPlainText(lexical);
    expect(extracted).toContain('Đoạn thứ nhất về Trà Tân Cương.');
    expect(extracted).toContain('<script>alert(1)</script> Đoạn thứ hai.');
  });

  it('calculates reading minutes at ~200 words/minute with minimum of 1', () => {
    const shortLexical = textToLexical('Bài viết ngắn');
    expect(calculateReadingMinutes(shortLexical)).toBe(1);

    const words450 = Array.from({ length: 450 }, (_, i) => `tu${i}`).join(' ');
    const longLexical = textToLexical(words450);
    expect(calculateReadingMinutes(longLexical)).toBe(3);
  });
});
