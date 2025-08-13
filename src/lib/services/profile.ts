import type { Profile } from '$lib/types/types';
import { get } from './api';

export const getUserProfile = async (): Promise<Profile> =>
  get('users/me?fields=id,role').then(({ data }) => data);
