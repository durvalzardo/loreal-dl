import type { Planogram, Size } from '$lib/types/types';

const data: Planogram[] = [];

export const planograms = $state({ data });

export function setPlanograms(data: Planogram[]) {
  planograms.data = data;
}
