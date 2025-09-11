import type { Brand } from '$lib/types/types';
import { writable } from 'svelte/store';

const data: Brand[] = [];
export const brands = $state({ data });
export const brandStore = writable(data);

export function setBrands(data: Brand[]) {
  brands.data = data.map((brand) => {
    if (!brand.source) {
      return brand;
    }

    return {
      ...brand,
      golden_rules: data.find(({ id }) => id === brand.source)?.golden_rules ?? []
    };
  });

  brandStore.set(brands.data);
}

export const getBrand = (id: number | string) =>
  brands.data.find((brand) => brand.slug === id || brand.id === Number(id));
