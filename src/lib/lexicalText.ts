/**
 * Pure utilities for converting between plain text and Lexical JSON AST.
 * Never interprets HTML or Markdown (prevents XSS / injection).
 */

export interface LexicalTextNode {
  type: 'text';
  version: 1;
  text: string;
  detail: number;
  format: number;
  mode: 'normal';
  style: string;
}

export interface LexicalParagraphNode {
  type: 'paragraph';
  version: 1;
  direction: 'ltr';
  format: '';
  indent: number;
  textFormat: number;
  children: LexicalTextNode[];
}

export interface LexicalRootObject {
  root: {
    type: 'root';
    version: 1;
    direction: 'ltr';
    format: '';
    indent: number;
    children: LexicalParagraphNode[];
  };
}

/**
 * Converts plain text into a valid Lexical JSON structure.
 * Paragraphs are split by blank lines (`\n\s*\n`). Single line breaks inside a paragraph
 * are preserved as spaces or separate text runs. HTML tags are kept as literal text.
 */
export function textToLexical(plainText: string): LexicalRootObject {
  const rawParagraphs = (plainText || '')
    .replace(/\r\n/g, '\n')
    .split(/\n\s*\n/)
    .map((p) => p.trim())
    .filter(Boolean);

  const paragraphs = rawParagraphs.length > 0 ? rawParagraphs : [''];

  return {
    root: {
      type: 'root',
      version: 1,
      direction: 'ltr',
      format: '',
      indent: 0,
      children: paragraphs.map((paragraphText) => ({
        type: 'paragraph',
        version: 1,
        direction: 'ltr',
        format: '',
        indent: 0,
        textFormat: 0,
        children: paragraphText
          ? [
              {
                type: 'text',
                version: 1,
                text: paragraphText,
                detail: 0,
                format: 0,
                mode: 'normal',
                style: '',
              },
            ]
          : [],
      })),
    },
  };
}

/**
 * Recursively extracts plain text from a Lexical JSON AST.
 */
export function lexicalToPlainText(lexicalData: unknown): string {
  if (!lexicalData || typeof lexicalData !== 'object') {
    return '';
  }

  const chunks: string[] = [];

  function walk(node: unknown): void {
    if (!node || typeof node !== 'object') return;
    const record = node as Record<string, unknown>;

    if (typeof record.text === 'string') {
      chunks.push(record.text);
    }

    // Extract text from custom blocks (pullQuote, image caption, etc.)
    if (record.type === 'block' && record.fields && typeof record.fields === 'object') {
      const fields = record.fields as Record<string, unknown>;
      for (const key of ['quote', 'caption', 'attribution']) {
        if (typeof fields[key] === 'string') {
          chunks.push(fields[key] as string);
        }
      }
    }

    if (Array.isArray(record.children)) {
      for (const child of record.children) {
        walk(child);
      }
    }

    if (record.root && typeof record.root === 'object') {
      walk(record.root);
    }
  }

  walk(lexicalData);

  return chunks.join(' ').replace(/\s+/g, ' ').trim();
}

/**
 * Counts words in a Lexical JSON AST and calculates reading time in minutes (200 words/min, min 1).
 */
export function calculateReadingMinutes(lexicalData: unknown): number {
  const text = lexicalToPlainText(lexicalData);
  if (!text) return 1;
  const wordCount = text.split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.ceil(wordCount / 200));
}
