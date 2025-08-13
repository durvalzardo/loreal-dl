import { get } from './api';
import type { Banner } from '$lib/types/types';
import { fetchOrLoad } from '$lib/db';

export const getBanners = async (): Promise<Banner[]> =>
  fetchOrLoad('banners', () => get(`items/banners`).then((banners) => banners?.data ?? []));
