import type { Banner } from '$lib/types/types';

const data: Banner[] = [];

export const banners = $state({ data });

export function setBanners(data: Banner[]) {
  banners.data = data;
}
