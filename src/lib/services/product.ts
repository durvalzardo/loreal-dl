import type { Channel, ProductMix, Vertical } from '$lib/types/types';
import { fetchOrLoad } from '$lib/db';
import { get } from './api';

const fields = [
  'id',
  'brand',
  'family',
  'vertical',
  'type',
  'EAN',
  'description',
  'channels.product_channel_id'
];

export const getProductMix = async (): Promise<ProductMix[]> =>
  await fetchOrLoad('product_mix', () =>
    get(`items/product_mix?fields=${fields.join(',')}&limit=-1`).then((mix) =>
      mix?.data?.map((row) => {
        return {
          ...row,
          channels: row.channels.map((v) => v.product_channel_id)
        };
      })
    )
  );

export const getProductChannels = async (): Promise<Channel[]> =>
  await fetchOrLoad('channels', () =>
    get(`items/product_channel?fields=id,name,image`).then((channels) => channels?.data ?? [])
  );

export const getProductVerticals = async (): Promise<Vertical[]> =>
  await fetchOrLoad('verticals', () =>
    get(`items/product_vertical?fields=id,name,image`).then((verticals) => verticals?.data ?? [])
  );
