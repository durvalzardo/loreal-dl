import { db, deleteData, getCachedData } from '$lib/db';
import { get } from './api';

export const getSyncStatus = async () => await get('sync');
export const getVersionId = async () => await get('items/version');

export const syncCollections = async () => {
  try {
    const { data: currentVersion } = await getVersionId();
    if (currentVersion?.version_id) {
      const databaseVersion = localStorage.getItem('version_id');
      if (!databaseVersion || databaseVersion !== String(currentVersion.version_id)) {
        console.log('Forcing data update');
        localStorage.setItem('version_id', String(currentVersion.version_id));
        await db.delete({ disableAutoOpen: false });
      }
    }
  } catch (error) {
    console.error('Error syncing collections:', error);
  }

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
