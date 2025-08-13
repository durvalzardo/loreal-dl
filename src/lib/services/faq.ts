import type { Faq } from '$lib/types/types';
import { fetchOrLoad } from '$lib/db';
import { get } from './api';

const fields = ['id', 'question', 'answer'];

export const getFaq = async (): Promise<Faq[]> =>
  await fetchOrLoad('faq', () =>
    get(`items/faq?fields=${fields.join(',')}`).then((faq) => faq?.data ?? [])
  );
