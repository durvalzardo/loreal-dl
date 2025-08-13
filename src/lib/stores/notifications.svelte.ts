const data: Notification = {
  id: 0,
  text: '',
  link: ''
};
const visible = false;

import type { Notification } from '$lib/types/types';

export const notification = $state({ data, visible });

export function setNotification(data: Notification) {
  notification.data = data;
  if (data?.text) {
    setTimeout(() => (notification.visible = true), 3000);
  }
}

export function closeNotification() {
  notification.visible = false;
  notification.data = data;
}
