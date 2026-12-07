import type { CollectionBeforeChangeHook } from 'payload';
import { calculateReadingMinutes } from '../lib/lexicalText';

export const computeReadingTime: CollectionBeforeChangeHook = ({
  data,
  originalDoc,
}) => {
  if (!data) return data;

  const content = data.content ?? originalDoc?.content;
  data.readingMinutes = calculateReadingMinutes(content);

  return data;
};
