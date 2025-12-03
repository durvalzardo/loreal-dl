import { db } from '$lib/db';
import { get } from './api';

export const getVersionId = async () => await get('items/version');

export const checkVersion = async (): Promise<boolean> => {
  try {
    const lastCheck = localStorage?.getItem('version_hb');
    // Check every 5 minutes
    if (lastCheck && Date.now() - parseInt(lastCheck) > 1000 * 60 * 5) {
      return false;
    }

    localStorage.setItem('version_hb', String(Date.now()));

    const res = await getVersionId();
    if (res?.data) {
      const { data: currentVersion } = res;
      if (currentVersion?.version_id) {
        const databaseVersion = localStorage.getItem('version_id');
        if (!databaseVersion || databaseVersion !== String(currentVersion.version_id)) {
          console.log('Forcing data update');
          localStorage.setItem('version_id', String(currentVersion.version_id));
          await db.delete({ disableAutoOpen: false });
          return true;
        }
      }
    }
  } catch (error) {
    console.error('Error syncing collections:', error);
  }

  return false;
};
