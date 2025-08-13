import { get } from './api';
import type { ContentCategory, ContentPost } from '$lib/types/types';
import { fetchOrLoad, getRecord } from '$lib/db';
import { createSlug } from '$lib/helpers/slug';

export const getContentCategories = async (): Promise<ContentCategory[]> =>
  fetchOrLoad('content_categories', () =>
    get(`items/content_categories`).then((categories) => categories?.data ?? [])
  );

export const getContentPosts = async (): Promise<ContentPost[]> =>
  fetchOrLoad('content', async () =>
    (await get(`items/content_posts?fields=*,files.*`).then((posts) => posts?.data ?? [])).map(
      (post: ContentPost) => ({
        ...post,
        slug: post.slug ?? createSlug(post.title)
      })
    )
  );

export const getContentPost = async (id: number): Promise<ContentPost | null> =>
  (await getRecord('content', id)) as ContentPost | null;
