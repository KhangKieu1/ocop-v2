import {
  AlignFeature,
  BlockquoteFeature,
  BlocksFeature,
  BoldFeature,
  FixedToolbarFeature,
  HeadingFeature,
  InlineToolbarFeature,
  ItalicFeature,
  LinkFeature,
  OrderedListFeature,
  ParagraphFeature,
  UnderlineFeature,
  UnorderedListFeature,
  lexicalEditor,
} from '@payloadcms/richtext-lexical';
import type { Field } from 'payload';
import { richTextBlocks } from '../blocks/richtext';
import { validateSafeHref } from './validators';

export const ocopLexicalEditor = lexicalEditor({
  features: [
    ParagraphFeature(),
    HeadingFeature({
      enabledHeadingSizes: ['h2', 'h3', 'h4'],
    }),
    BoldFeature(),
    ItalicFeature(),
    UnderlineFeature(),
    UnorderedListFeature(),
    OrderedListFeature(),
    BlockquoteFeature(),
    AlignFeature(),
    LinkFeature({
      fields: ({ defaultFields }) =>
        defaultFields.map((field): Field => {
          if ('name' in field && field.name === 'url' && field.type === 'text' && !field.hasMany) {
            return {
              ...field,
              hasMany: false,
              validate: (value) =>
                validateSafeHref(typeof value === 'string' ? value : undefined, {
                  required: true,
                  allowMailto: true,
                }),
            } as Field;
          }
          return field as Field;
        }),
    }),
    BlocksFeature({
      blocks: richTextBlocks,
    }),
    FixedToolbarFeature(),
    InlineToolbarFeature(),
  ],
});
