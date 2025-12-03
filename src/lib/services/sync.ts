import { db, deleteData, getCachedData } from '$lib/db';
import { get } from './api';
import { checkVersion } from './version';

export const getSyncStatus = async () => await get('sync');

export const syncCollections = async () => {
  await checkVersion();

  const status = await getSyncStatus();
  const collections = await getCachedData('collections');

  if (!status) return;

  const { data } = status;

  await Promise.all(
    data?.map(async ({ collection, seq }) => {
      if (!db.tables.includes(collection)) {
        // collection does not exist
        return;
      }

      const curr = collections.find((row) => row.collection === collection);
      if (curr && curr.seq !== seq) {
        console.log(collection, 'expired');
        return await deleteData(collection);
      }
    })
  );

  await db.transaction('rw', db.collections, async () => {
    // Clear all existing collections first
    await db.collections.clear();
    // Use bulkPut to add all items at once
    await db.collections.bulkPut(data);
  });
};
