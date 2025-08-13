import { afterNavigate } from '$app/navigation';
import { track } from '$lib/services/analytics';

export function usePageTracking() {
  afterNavigate(({ to }) => {
    if (!to?.url) {
      return;
    }

    if (to.url.pathname === '/login') {
      return;
    }

    let session_id;
    if (typeof localStorage !== 'undefined') {
      const _session_id = (localStorage.getItem('session_id') ?? '').split('|');
      if (_session_id.length > 1) {
        if (new Date().getTime() - 1000 * 60 * 30 < Number.parseInt(_session_id[1])) {
          session_id = _session_id[0];
        }
      }
      if (!session_id) {
        session_id = crypto.randomUUID();
        localStorage.setItem('session_id', `${session_id}|${new Date().getTime()}`);
      }
    }

    track('pageview', to.url.pathname, session_id);
  });
}
