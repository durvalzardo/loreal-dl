import type { Place } from '$lib/types/types';

const data: Place[] = [];
export const places = $state({ data });

export function setPlaces(data: Place[]) {
  places.data = data;
}
