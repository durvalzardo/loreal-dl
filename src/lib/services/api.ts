/**
 * @description This file is used to fetch data from the API on development environment
 * @author Pedro Balsemão
 * @version 1.0.0
 * @since 2025-02-08
 */

import { PUBLIC_BASE_URL } from '$env/static/public';

let fetch = globalThis.fetch;

export const setFetch = (f: typeof fetch) => {
  fetch = f;
};

const isSSO = () => {
  let sso = false;
  if (typeof window !== 'undefined') {
    sso = localStorage.getItem('sso') ? true : false;
  }

  return sso;
};

const getToken = () => {
  if (typeof window !== 'undefined') {
    const token = localStorage.getItem('token') ?? '';
    if (token) {
      if (!isTokenExpired(token)) {
        return token;
      }

      localStorage.removeItem('token');
    }
  }
  return null;
};

const fetcher = async (endpoint: string, options: RequestInit = {}) => {
  const url = `${PUBLIC_BASE_URL}/${endpoint}`;

  let token = null;
  if (isSSO()) {
    options.credentials = 'include';
  } else {
    token = getToken();
    if (token) {
      options.headers = {
        ...options.headers,
        Authorization: `Bearer ${token}`
      };
    }
  }

  return await fetch(url, options)
    .then(async (res) => {
      if (res.status == 401 || res.status == 403) {
        if (token) {
          localStorage.removeItem('token');
        }
        if (isSSO()) {
          localStorage.removeItem('sso');
        }
      }
      if (res.status !== 204) {
        return await res.json();
      }
      return null;
    })
    .catch((err) => {
      console.log('error', err);
      return {
        status: 500,
        message: 'Internal server error'
      };
    });
};

export const get = async (endpoint: string) => {
  if (!isSSO() && !getToken()) {
    return null;
  }
  return await fetcher(endpoint);
};

export const post = async (endpoint: string, data: object) => {
  return await fetcher(endpoint, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(data)
  });
};

export const fetchPages = async (endpoint: string, max = 20) => {
  const data = [];

  let count = 0;
  for (let i = 1; i <= max; i++) {
    const url = `${endpoint}&page=${i}`;
    const rows = (await get(url))?.data;
    if (!rows || rows.length === 0) break;

    data.push(...rows);

    if (rows.length < count) break;
    count = rows.length;
  }

  return data;
};

export const isTokenExpired = (token: string) => {
  try {
    // Split the token into its parts
    const [, payloadBase64] = token.split('.');

    // If there's no payload part, the token is invalid
    if (!payloadBase64) return true;

    // Decode the base64 payload
    const payload = JSON.parse(atob(payloadBase64.replace(/-/g, '+').replace(/_/g, '/')));

    // Check if there's an expiration claim
    if (!payload.exp) return false; // If no expiration, consider it valid

    // Compare expiration timestamp with current time
    const currentTime = Math.floor(Date.now() / 1000); // Convert to seconds
    return payload.exp < currentTime;
  } catch (error) {
    console.error('Error decoding token:', error);
    return true; // Consider invalid tokens as expired
  }
};
