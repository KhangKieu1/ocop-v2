import { type MigrateDownArgs, type MigrateUpArgs, sql } from '@payloadcms/db-postgres';

export async function up({ db }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
    CREATE EXTENSION IF NOT EXISTS pg_trgm;
    DO $$
    BEGIN
      IF EXISTS (
        SELECT 1 FROM information_schema.tables
        WHERE table_name = 'search_index'
      ) THEN
        CREATE INDEX IF NOT EXISTS idx_search_title_trgm
          ON search_index USING gin (title_norm gin_trgm_ops);
        CREATE INDEX IF NOT EXISTS idx_search_body_trgm
          ON search_index USING gin (body_norm gin_trgm_ops);
      END IF;
    END
    $$;
  `);
}

export async function down({ db }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
    DROP INDEX IF EXISTS idx_search_title_trgm;
    DROP INDEX IF EXISTS idx_search_body_trgm;
  `);
}
