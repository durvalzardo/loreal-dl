import { db, getCachedData } from '$lib/db';
import type { ProductMix } from '$lib/types/types.js';

export const load = async ({ url }) => {
  const search = url.searchParams.get('q') || '';

  async function getResultsFromDB(searchTerm: string) {
    const searchConfig = [
      { label: 'Marcas', table: 'brands', field: 'name' },
      { label: 'Móveis', table: 'places', field: 'title' },
      { label: 'Planogramas', table: 'planograms', field: 'title' },
      { label: 'MIX', table: 'product_mix', field: 'description' },
      { label: 'PLV', table: 'plv', field: 'title' }
    ];

    const results = new Map(searchConfig.map(({ label }) => [label, []]));

    const searchPromises = searchConfig.map(async ({ label, table, field }) => {
      const res = await db[table].toArray();
      let filtered = res;
      if (label === 'PLV') {
        filtered = res.filter(
          (item) =>
            (item[field].toLowerCase().includes(searchTerm.toLowerCase()) &&
              item.type === 'images') ||
            (item.description.toLowerCase().includes(searchTerm.toLowerCase()) &&
              item.type === 'images')
        );
      } else if (label === 'MIX') {
        const families = await getCachedData('product_families');
        const byFamily = (item: any) => {
          const family = families?.find(({ id }) => id === Number(item.family));
          return family && family.name.toLowerCase().includes(searchTerm.toLowerCase());
        };
        const byDescription = (item: any) => {
          return item[field].toLowerCase().includes(searchTerm.toLowerCase());
        };

        filtered = [...filtered.filter(byFamily), ...filtered.filter(byDescription)];
        filtered = filtered.filter(
          (value, index, self) => index === self.findIndex((t) => t.id === value.id)
        );
      } else {
        filtered = res.filter((item) =>
          item[field].toLowerCase().includes(searchTerm.toLowerCase())
        );
      }

      results.set(label, filtered);
    });

    await Promise.all(searchPromises);
    return results;
  }

  const results = await getResultsFromDB(search);

  if (results.get('MIX')) {
    const families = await getCachedData('product_families');
    const mix_data: ProductMix[] = results.get('MIX') ?? [];
    const mix = mix_data.reduce((acc, cur) => {
      const { family, EAN, brand, description } = cur;
      if (!acc[family]) {
        const _family = families?.find(({ id }) => id === Number(family));
        acc[family] = {
          img: _family?.image ?? '',
          name: _family?.name ?? '',
          brand,
          products: {}
        };
      }

      acc[family].products[EAN] = description;
      return acc;
    }, Object());

    results.set(
      'MIX',
      Object.values(mix).map((item) => ({
        ...item,
        products: Object.entries(item.products).map(([ean, product]) => ({ ean, product }))
      }))
    );
  }

  return { results };
};
