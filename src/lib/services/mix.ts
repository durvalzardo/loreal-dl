import { fetchOrLoad, getCachedDataWhere } from '$lib/db';
import type { Mix, MixCategory, MixFamily } from '$lib/types/types';
import { fetchPages } from './api';

export const getMix = async (): Promise<Mix[]> =>
  await fetchOrLoad('mix', () => fetchPages(`items/mix?sort=id`));

export const getMixCategories = async (): Promise<MixCategory[]> =>
  await fetchOrLoad('mix_categories', () => fetchPages(`items/mix_categories?sort=id`));

export const getMixFamilies = async (): Promise<MixFamily[]> =>
  await fetchOrLoad('mix_families', () => fetchPages(`items/mix_families?sort=id`));

export const getMixByBrand = async (brandId: number): Promise<Mix[]> => {
  // Make sure mix is loaded
  await getMix();
  return (await getCachedDataWhere('mix', 'brand', brandId)) as Mix[];
};
