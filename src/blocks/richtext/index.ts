import type { Block } from 'payload';
import { EmbedVideoBlock } from './EmbedVideoBlock';
import { GalleryBlock } from './GalleryBlock';
import { ImageBlock } from './ImageBlock';
import { PullQuoteBlock } from './PullQuoteBlock';

export { EmbedVideoBlock, GalleryBlock, ImageBlock, PullQuoteBlock };

export const richTextBlocks: Block[] = [
  ImageBlock,
  GalleryBlock,
  PullQuoteBlock,
  EmbedVideoBlock,
];
