import type { RequestHandler } from './$types';
import { PUBLIC_API_URL } from '$env/static/public';
import { json, error } from '@sveltejs/kit';

export const GET: RequestHandler = async ({ fetch, request }) => {
  const endpoint = request.url.split('/api/')[1];

  let headers: HeadersInit = {
    Origin: PUBLIC_API_URL
  };
  if (request.headers.has('Authorization')) {
    headers = {
      ...headers,
      Authorization: request.headers.get('Authorization') ?? ''
    };
  }

  const response = await fetch(`${PUBLIC_API_URL}/${endpoint}`, {
    method: 'GET',
    headers
  });

  if (!response.ok) {
    console.log('error', response.status, response.statusText);
    return error(response.status, response.statusText);
  }

  return json(await response.json());
};

export const POST: RequestHandler = async ({ request }) => {
  const body = await request.json();
  const endpoint = request.url.split('/api/')[1];

  let headers: HeadersInit = { 'Content-Type': 'application/json' };
  if (request.headers.has('Authorization')) {
    headers = {
      ...headers,
      Authorization: request.headers.get('Authorization') ?? ''
    };
  }

  const response = await fetch(`${PUBLIC_API_URL}/${endpoint}`, {
    method: 'POST',
    body: JSON.stringify(body),
    headers
  }).then(async (res) => res.json());

  return json(response);
};
