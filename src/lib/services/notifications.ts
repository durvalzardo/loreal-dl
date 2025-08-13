import { get } from './api';
import type { Notification } from '$lib/types/types';

export const getNotifications = async (): Promise<Notification[]> =>
  await get(`items/notifications?sort=id&order=desc&status=published&limit=1`).then(
    (notifications) => notifications?.data ?? []
  );
