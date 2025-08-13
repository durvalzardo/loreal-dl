import { fetchOrLoad } from '$lib/db';
import type { PLV } from '$lib/types/types';
import { fetchPages } from './api';

export const getPLV = async (): Promise<PLV[]> =>
  await fetchOrLoad('plv', () => fetchPages(`items/plv_assets?sort=id`));
