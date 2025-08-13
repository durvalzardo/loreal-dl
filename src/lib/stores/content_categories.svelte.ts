import type { ContentCategory } from '$lib/types/types';

const data: ContentCategory[] = [];

export const contentCategories = $state({ data });

export function setContentCategories(data: ContentCategory[]) {
  contentCategories.data = data;
}
