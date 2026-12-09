#!/usr/bin/env -S node
import type { Contract as End } from '../../snapshots/e5aafd2b0f5b4527af544a34990041372ad9d4f0fdc0b195f60f4cd64792246b/contract';
import endContract from '../../snapshots/e5aafd2b0f5b4527af544a34990041372ad9d4f0fdc0b195f60f4cd64792246b/contract.json' with { type: 'json' };
import {
  Migration,
  MigrationCLI,
  col,
  fn,
  lit,
  primaryKey,
  sql,
} from '@prisma/orm-postgres/migration';

export default class M extends Migration<never, End> {
  override readonly endContractJson = endContract;

  override get operations() {
    return [
      this.createSchema({ schema: 'public' }),
      this.createNativeEnumType({
        schema: 'public',
        typeName: 'project_status_enum',
        members: ['active', 'completed'],
      }),
      this.createTable({
        schema: 'public',
        table: 'project',
        columns: [
          col('createdAt', 'timestamp(6)', {
            notNull: true,
            default: fn(sql`now()`),
            codecRef: { codecId: 'pg/timestamp-date@1', typeParams: { precision: 6 } },
          }),
          col('description', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('id', 'SERIAL', { notNull: true, codecRef: { codecId: 'pg/int4@1' } }),
          col('name', 'character varying', {
            notNull: true,
            codecRef: { codecId: 'sql/varchar@1' },
          }),
          col('status', '"project_status_enum"', {
            notNull: true,
            default: lit('active'),
            codecRef: { codecId: 'pg/enum@1', typeParams: { typeName: 'project_status_enum' } },
          }),
        ],
        constraints: [primaryKey(['id'], { name: 'PK_4d68b1358bb5b766d3e78f32f57' })],
      }),
    ];
  }
}

MigrationCLI.run(import.meta.url, M);
