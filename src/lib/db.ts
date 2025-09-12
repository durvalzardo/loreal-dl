import Dexie, { type EntityTable } from 'dexie';
import type {
  Banner,
  Brand,
  Channel,
  Collections,
  ContentCategory,
  ContentPost,
  Faq,
  Form,
  Notification,
  Mix,
  MixCategory,
  MixFamily,
  Place,
  Planogram,
  PLV,
  ProductFamily,
  ProductMix,
  Size,
  Vertical
} from './types/types';

type Schema = {
  brands: EntityTable<Brand, 'id'>;
  content: EntityTable<ContentPost, 'id'>;
  channels: EntityTable<Channel, 'id'>;
  faq: EntityTable<Faq, 'id'>;
  forms: EntityTable<Form, 'id'>;
  mix: EntityTable<Mix, 'id'>;
  mix_categories: EntityTable<MixCategory, 'id'>;
  mix_families: EntityTable<MixFamily, 'id'>;
  notifications: EntityTable<Notification, 'id'>;
  places: EntityTable<Place, 'id'>;
  planograms: EntityTable<Planogram, 'id'>;
  sizes: EntityTable<Size, 'id'>;
  content_categories: EntityTable<ContentCategory, 'id'>;
  banners: EntityTable<Banner, 'id'>;
  collections: EntityTable<Collections, 'collection'>;
  product_families: EntityTable<ProductFamily, 'id'>;
  product_mix: EntityTable<ProductMix, 'id'>;
  verticals: EntityTable<Vertical, 'id'>;
  plv: EntityTable<PLV, 'id'>;
};

const db = new Dexie('guiaexec-dl') as Dexie & Schema;

const stores = {
  brands: 'id, name',
  content: 'id, title',
  channels: 'id',
  faq: 'id',
  forms: 'id',
  mix: 'id, brand',
  mix_categories: 'id',
  mix_families: 'id',
  notifications: 'id',
  places: 'id, title',
  planograms: 'id, title',
  sizes: 'id, size',
  content_categories: 'id, name',
  banners: 'id, name',
  collections: 'collection',
  product_families: 'id',
  product_mix: 'id, description',
  verticals: 'id',
  plv: 'id',
  plv_link: 'id'
};

// To delete all data, just bump the version number
db.version(19)
  .stores(stores)
  .upgrade((tx) => {
    tx.storeNames.map((tbl) => tx.table(tbl).clear());
  });

export async function addData<T extends keyof Schema>(
  data: Schema[T] extends EntityTable<infer U, any> ? U | U[] : never,
  store: T
) {
  if (Array.isArray(data)) {
    for (const item of data) {
      await db[store].add(item);
    }
  } else {
    await db[store].add(data);
  }
}

export async function getCachedData(store: keyof Schema) {
  const cachedData = await db[store].count();
  if (cachedData > 0) {
    return db[store].toArray();
  }
  return [];
}

export async function getCachedDataWhere(store: keyof Schema, index: string, value: string) {
  return db[store].where(index).equals(value).toArray() || [];
}

export async function getRecord(store: keyof Schema, id: number | string) {
  const cachedData = await db[store].get(id);
  if (cachedData) {
    return cachedData;
  }
  return null;
}

export const dropDatabase = async () => {
  // Delete all data from all tables
  const tables = db.tables.map((table) => table.name);
  await db.transaction('rw', tables, async () => {
    for (const table of tables) {
      await db.table(table).clear();
    }
  });
  await db.delete();
};

export const deleteData = async (store: keyof Schema) => await db[store].clear();

export async function fetchOrLoad(store: keyof Schema, service: () => Promise<any>) {
  const cachedData = await getCachedData(store);
  if (cachedData && cachedData.length > 0) {
    return cachedData;
  }

  const data = await service();

  if (!data) {
    return [];
  }

  // Use transaction for bulk operations
  await db.transaction('rw', db[store], async () => {
    await addData(data, store);
  });

  return data;
}

export { db };
