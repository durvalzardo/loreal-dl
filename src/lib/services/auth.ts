import { post } from './api';
import { goto } from '$app/navigation';
import { dropDatabase } from '$lib/db';

export const INDIRECT_ROLE_ID = '5b6fb043-127c-46f9-a458-27a161702f15';

export const login = async (email: string, password: string) => {
  if (typeof window !== 'undefined') {
    localStorage.removeItem('token');
  }

  const response = await post('auth/login', { email, password }).then(({ data }) => {
    if (data.access_token) {
      localStorage.setItem('token', data.access_token);
    }
    if (data.refresh_token) {
      localStorage.setItem('refresh_token', data.refresh_token);
    }

    return data;
  });
  return response;
};

export const logout = async () => {
  if (typeof window !== 'undefined') {
    const refreshToken = localStorage.getItem('refresh_token');
    const sso = localStorage.getItem('sso');
    if (refreshToken || sso) {
      await post('auth/logout', refreshToken ? { refresh_token: refreshToken } : {});
    }

    await dropDatabase();
    localStorage.removeItem('token');
    localStorage.removeItem('refresh_token');
  }
  await goto('/login');
};
