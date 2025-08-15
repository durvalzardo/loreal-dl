import { fetchOrLoad } from '$lib/db';
import type { Brand } from '$lib/types/types';
import { get } from './api';

const fields = [
  // 'id',
  // 'name',
  // 'logo',
  // 'source',
  // 'category.id',
  // 'category.name',
  // 'arrivals.*',
  // 'golden_rules.*',
  // 'pillars.*'
  '*'
];

export const getBrands = async (): Promise<Brand[]> =>
  (
    await fetchOrLoad('brands', () =>
      get(`items/brands?fields=${fields.join(',')}&sort=name`).then((brands) => brands?.data ?? [])
    )
  )
    .toSorted((a: Brand, b: Brand) => a.name.localeCompare(b.name))
    .map((brand: Brand) => ({
      ...brand,
      slug: brand.name
        .toLowerCase()
        .replace("'", '')
        .replace('ô', 'o')
        .replace('é', 'e')
        .trim()
        .replace(/[^a-z0-9]+/g, '-')
    }));
