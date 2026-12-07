import type { Block } from 'payload';
import {
  CtaBannerBlock,
  IntegrationPillarsBlock,
  RichTextHomeBlock,
} from './ContentBlocks';
import {
  FeaturedDestinationsBlock,
  FeaturedNewsBlock,
  FeaturedProductsBlock,
  FeaturedStoriesBlock,
} from './FeaturedBlocks';
import { HeroBlock } from './HeroBlock';
import { KpiStatsBlock } from './KpiStatsBlock';
import { QuickLinksBlock } from './QuickLinksBlock';

export {
  CtaBannerBlock,
  FeaturedDestinationsBlock,
  FeaturedNewsBlock,
  FeaturedProductsBlock,
  FeaturedStoriesBlock,
  HeroBlock,
  IntegrationPillarsBlock,
  KpiStatsBlock,
  QuickLinksBlock,
  RichTextHomeBlock,
};

export const homeBlocks: Block[] = [
  HeroBlock,
  QuickLinksBlock,
  KpiStatsBlock,
  FeaturedNewsBlock,
  FeaturedProductsBlock,
  FeaturedStoriesBlock,
  FeaturedDestinationsBlock,
  IntegrationPillarsBlock,
  CtaBannerBlock,
  RichTextHomeBlock,
];
