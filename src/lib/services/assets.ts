import { PUBLIC_API_URL } from '$env/static/public';
import { get } from './api';

export const getAsset = async (id: string) =>
  await get(`assets/${id}`).then((assets) => assets?.data ?? []);

export const assetURL = (id: string) => `${PUBLIC_API_URL}/assets/${id}`;
