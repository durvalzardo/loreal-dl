import type { ContentPost } from '$lib/types/types';

const data: ContentPost[] = [];

export const content = $state({ data });

export function setContentPosts(data: ContentPost[]) {
  content.data = data?.toSorted((a, b) => b.id - a.id);
}

export const getLastPost = (): ContentPost => content.data[0];
