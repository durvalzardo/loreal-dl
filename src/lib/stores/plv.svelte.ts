import type { PLV } from '$lib/types/types';

const data: PLV[] = [];

export const plv = $state({ data });

export function setPLV(data: PLV[]) {
  plv.data = data;
}
