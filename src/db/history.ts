import * as SQLite from 'expo-sqlite';
import type { HistoryRecord, MediaType, PublishingPackage } from '../types/content';

const DB_NAME = 'content_distribution.db';

let dbPromise: Promise<SQLite.SQLiteDatabase> | null = null;

function getDb(): Promise<SQLite.SQLiteDatabase> {
  if (!dbPromise) {
    dbPromise = SQLite.openDatabaseAsync(DB_NAME).then(async (db) => {
      await db.execAsync(`
        CREATE TABLE IF NOT EXISTS publish_history (
          id TEXT PRIMARY KEY NOT NULL,
          title TEXT NOT NULL,
          description TEXT NOT NULL,
          tags TEXT NOT NULL,
          media_uri TEXT,
          media_type TEXT,
          package_json TEXT NOT NULL,
          created_at TEXT NOT NULL
        );
      `);
      return db;
    });
  }
  return dbPromise;
}

interface HistoryRow {
  id: string;
  title: string;
  description: string;
  tags: string;
  media_uri: string | null;
  media_type: string | null;
  package_json: string;
  created_at: string;
}

function rowToRecord(row: HistoryRow): HistoryRecord {
  return {
    id: row.id,
    title: row.title,
    description: row.description,
    tags: JSON.parse(row.tags) as string[],
    mediaUri: row.media_uri,
    mediaType: (row.media_type as MediaType | null) ?? null,
    package: JSON.parse(row.package_json) as PublishingPackage,
    createdAt: row.created_at,
  };
}

export async function saveHistory(record: HistoryRecord): Promise<void> {
  const db = await getDb();
  await db.runAsync(
    `INSERT INTO publish_history
      (id, title, description, tags, media_uri, media_type, package_json, created_at)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
    record.id,
    record.title,
    record.description,
    JSON.stringify(record.tags),
    record.mediaUri,
    record.mediaType,
    JSON.stringify(record.package),
    record.createdAt,
  );
}

export async function getHistoryList(limit = 50): Promise<HistoryRecord[]> {
  const db = await getDb();
  const rows = await db.getAllAsync<HistoryRow>(
    `SELECT * FROM publish_history ORDER BY created_at DESC LIMIT ?`,
    limit,
  );
  return rows.map(rowToRecord);
}

export async function getHistoryById(id: string): Promise<HistoryRecord | null> {
  const db = await getDb();
  const row = await db.getFirstAsync<HistoryRow>(
    `SELECT * FROM publish_history WHERE id = ?`,
    id,
  );
  return row ? rowToRecord(row) : null;
}

export async function deleteHistory(id: string): Promise<void> {
  const db = await getDb();
  await db.runAsync(`DELETE FROM publish_history WHERE id = ?`, id);
}
