import type { Channel, Vertical } from '$lib/types/types';
import { fetchOrLoad } from '$lib/db';
import { get } from './api';

export const getProductChannels = async (): Promise<Channel[]> =>
  await fetchOrLoad('channels', () =>
    get(`items/product_channel?fields=id,name,image`).then((channels) => channels?.data ?? [])
  );

export const getProductVerticals = async (): Promise<Vertical[]> =>
  await fetchOrLoad('verticals', () =>
    get(`items/product_vertical?fields=id,name,image`).then((verticals) => verticals?.data ?? [])
  );
