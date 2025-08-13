import type { Planogram, Size } from '$lib/types/types';

const data: Planogram[] = [];
const productSizes: Size[] = [];

export const planograms = $state({ data, productSizes });

export function setPlanograms(data: Planogram[]) {
  planograms.data = data;
}
