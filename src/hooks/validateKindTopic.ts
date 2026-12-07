import { APIError, type CollectionBeforeValidateHook } from 'payload';
import { adminCreatePresetStorage } from '../lib/adminPresetContext';
import type { ArticleKind } from '../lib/paths';

export type ArticleTopic =
  | 'GENERAL'
  | 'POLICY'
  | 'TRADE_PROMOTION'
  | 'LOCAL_OCOP'
  | 'CULTURE'
  | 'JOURNEY'
  | 'REPORTAGE'
  | 'OVERVIEW'
  | 'EXPORT_MARKET'
  | 'STANDARDS'
  | 'DIGITAL';

export const VALID_TOPICS_BY_KIND: Record<ArticleKind, readonly ArticleTopic[]> = {
  NEWS: ['GENERAL', 'POLICY', 'TRADE_PROMOTION', 'LOCAL_OCOP'],
  STORY: ['CULTURE', 'JOURNEY', 'REPORTAGE'],
  INTEGRATION: ['OVERVIEW', 'EXPORT_MARKET', 'STANDARDS', 'DIGITAL'],
};

export function isValidKindTopic(
  kind: string | null | undefined,
  topic: string | null | undefined,
): boolean {
  if (!kind || !topic) return false;
  const validTopics = VALID_TOPICS_BY_KIND[kind as ArticleKind];
  if (!validTopics) return false;
  return validTopics.includes(topic as ArticleTopic);
}

export function findKindByTopic(topic: string | null | undefined): ArticleKind | null {
  if (!topic) return null;
  for (const [k, topics] of Object.entries(VALID_TOPICS_BY_KIND) as [
    ArticleKind,
    readonly ArticleTopic[],
  ][]) {
    if (topics.includes(topic as ArticleTopic)) {
      return k;
    }
  }
  return null;
}

export const validateKindTopic: CollectionBeforeValidateHook = ({
  data,
  operation,
  originalDoc,
  req,
}) => {
  if (!data) return data;

  if (operation === 'create' && !data.title) {
    const store = adminCreatePresetStorage.getStore();
    const rawQueryPreset = typeof req?.query?.preset === 'string' ? req.query.preset : undefined;
    const rawQueryTopic = typeof req?.query?.topic === 'string' ? req.query.topic : undefined;
    const requestedPreset = (store?.preset || rawQueryPreset) as ArticleKind | undefined;
    const requestedTopic = (store?.topic || rawQueryTopic) as ArticleTopic | undefined;

    if (requestedPreset && VALID_TOPICS_BY_KIND[requestedPreset]) {
      data.kind = requestedPreset;
      const validTopics = VALID_TOPICS_BY_KIND[requestedPreset];
      data.topic =
        requestedTopic && validTopics.includes(requestedTopic) ? requestedTopic : validTopics[0];
    } else if (requestedTopic) {
      const inferredFromTopic = findKindByTopic(requestedTopic);
      if (inferredFromTopic) {
        data.kind = inferredFromTopic;
        data.topic = requestedTopic;
      }
    }
  }

  let kind = (data.kind ?? originalDoc?.kind) as ArticleKind | undefined;
  let topic = (data.topic ?? originalDoc?.topic) as ArticleTopic | undefined;

  if (kind && !topic && VALID_TOPICS_BY_KIND[kind]) {
    topic = VALID_TOPICS_BY_KIND[kind][0];
    data.topic = topic;
  } else if (topic && !kind) {
    const inferred = findKindByTopic(topic);
    if (inferred) {
      kind = inferred;
      data.kind = kind;
    }
  }

  if (!kind || !topic) {
    return data;
  }

  if (!isValidKindTopic(kind, topic)) {
    const inferredKind = findKindByTopic(topic);
    const kindChanged = Boolean(data.kind && originalDoc?.kind && data.kind !== originalDoc.kind);
    const topicUnchanged = !data.topic || data.topic === originalDoc?.topic;

    if (kindChanged && topicUnchanged && VALID_TOPICS_BY_KIND[kind]) {
      topic = VALID_TOPICS_BY_KIND[kind][0];
      data.topic = topic;
    } else if (inferredKind) {
      kind = inferredKind;
      data.kind = kind;
    } else {
      const kindLabels: Record<ArticleKind, string> = {
        NEWS: 'Tin tức & Sự kiện',
        STORY: 'Câu chuyện OCOP',
        INTEGRATION: 'OCOP Hội nhập',
      };
      const allowed = VALID_TOPICS_BY_KIND[kind]?.join(', ') || 'không xác định';
      throw new APIError(
        `Mục con đang chọn (${topic}) không thuộc mục chính "${kindLabels[kind] || kind}". Vui lòng chọn đúng Mục con cùng nhóm (${allowed}).`,
        400,
        undefined,
        true,
      );
    }
  }

  if (topic !== 'EXPORT_MARKET' && data.marketCode) {
    data.marketCode = null;
  }

  return data;
};
