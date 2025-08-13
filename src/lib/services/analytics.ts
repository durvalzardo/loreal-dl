import { post } from './api';

// Track analytics events, but don't throw errors
export const track = async (event: string, url?: string, session_id?: string) =>
  await post('items/analytics', { event, url, session_id }).catch((error) => console.error(error));
