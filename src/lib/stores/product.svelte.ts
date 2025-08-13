import type { Channel, ProductFamily, ProductMix, Size, Vertical } from '$lib/types/types';

const data: ProductMix[] = [];
const families: ProductFamily[] = [];
const channels: Channel[] = [];
const sizes: Size[] = [];
const verticals: Vertical[] = [];

export const mix = $state({
  data,
  channels,
  families,
  sizes,
  verticals
});

export function setProductMix(data: ProductMix[]) {
  mix.data = data;
}

export function getProductMix(brand_id: number | string): ProductMix[] {
  return mix.data.filter(({ brand }) => brand === Number(brand_id));
}

export function setProductChannels(data: Channel[]) {
  mix.channels = data;
}

export function getProductChannels(): Channel[] {
  return mix.channels;
}

export function setProductFamilies(data: ProductFamily[]) {
  mix.families = data;
}

export function getProductFamilies(): ProductFamily[] {
  return mix.families;
}

export function setProductSizes(data: Size[]) {
  mix.sizes = data;
}

export function getProductSizes(): Size[] {
  return mix.sizes;
}

export function setProductVerticals(data: Vertical[]) {
  mix.verticals = data;
}

export function getProductVerticals(): Vertical[] {
  return mix.verticals;
}
