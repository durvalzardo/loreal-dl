import { fetchPages } from './api';
import type { Planogram } from '$lib/types/types';
import { fetchOrLoad } from '$lib/db';

const fields = [
  'id',
  'type',
  'title',
  'share',
  'brand.id',
  'vertical.*',
  'channels.*',
  'sizes.*',
  'images.*',
  'planograms.*'
];

export const getPlanograms = async (): Promise<Planogram[]> =>
  fetchOrLoad('planograms', () =>
    fetchPages(`items/planograms?fields=${fields.join(',')}&sort=title`)
  );
