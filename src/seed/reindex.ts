import { getPayload } from 'payload';
import {
  COLLECTION_TO_SEARCH_TYPE,
  syncDocumentToSearchIndex,
} from '../hooks/syncSearchIndex';
import configPromise from '../payload.config';

export async function runReindex(): Promise<void> {
  const payload = await getPayload({ config: configPromise });
  payload.logger.info('Bắt đầu tái lập chỉ mục tìm kiếm (search-index)...');

  let totalIndexed = 0;

  for (const collectionSlug of Object.keys(COLLECTION_TO_SEARCH_TYPE)) {
    let page = 1;
    let hasNextPage = true;

    while (hasNextPage) {
      const result = await payload.find({
        collection: collectionSlug as 'articles',
        limit: 100,
        page,
        depth: 0,
        overrideAccess: true,
      });

      for (const doc of result.docs) {
        await syncDocumentToSearchIndex({
          payload,
          collectionSlug,
          doc: doc as unknown as Record<string, unknown>,
        });
        totalIndexed += 1;
      }

      hasNextPage = result.hasNextPage;
      page += 1;
    }
  }

  payload.logger.info(`Đã đồng bộ xong ${totalIndexed} bản ghi vào search-index.`);
}

const isDirectExecution =
  typeof process !== 'undefined' &&
  Array.isArray(process.argv) &&
  process.argv.some((arg) => arg.includes('reindex'));

if (isDirectExecution) {
  runReindex()
    .then(() => {
      process.exit(0);
    })
    .catch((err) => {
      console.error('Lỗi khi chạy reindex:', err);
      process.exit(1);
    });
}
