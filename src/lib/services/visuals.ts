import { get } from './api';
import type { Visual } from '$lib/types/types';
import { fetchOrLoad } from '$lib/db';

const fields = ['id', 'image', 'brand', 'category.*'];

export const getVisuals = async (): Promise<Visual[]> =>
  fetchOrLoad('visuais', () =>
    get(`items/visuais?fields=${fields.join(',')}`).then((visuais) => visuais?.data ?? [])
  );
