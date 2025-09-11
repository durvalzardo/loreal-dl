import type { Form } from '$lib/types/types';
import { fetchOrLoad } from '$lib/db';
import { get } from './api';

const fields = ['id', 'name', 'link'];

export const getForms = async (): Promise<Form[]> =>
  await fetchOrLoad('forms', () =>
    get(`items/forms?ts=1&fields=${fields.join(',')}`).then((forms) => forms?.data ?? [])
  );
