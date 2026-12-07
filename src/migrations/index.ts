import * as migration_20261113_000001_search_trgm_indexes from './20261113_000001_search_trgm_indexes';

export const migrations = [
  {
    up: migration_20261113_000001_search_trgm_indexes.up,
    down: migration_20261113_000001_search_trgm_indexes.down,
    name: '20261113_000001_search_trgm_indexes',
  },
];
