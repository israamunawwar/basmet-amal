import { useSyncExternalStore } from 'react';

/** Two tabs: the home page (with its anchored sections) and the donate page. */
export type Tab = 'home' | 'donate' | 'services' | 'locations';
export interface Route { tab: Tab; section: string | null }

const read = () => (typeof location === 'undefined' ? '' : location.hash.replace(/^#\/?/, ''));
const subscribe = (cb: () => void) => {
  addEventListener('hashchange', cb);
  return () => removeEventListener('hashchange', cb);
};

export function parseHash(hash: string): Route {
  if (hash === 'donate' || hash === 'services' || hash === 'locations') return { tab: hash, section: null };
  return { tab: 'home', section: hash && hash !== 'home' ? hash : null };
}

export function useRoute(): Route {
  const hash = useSyncExternalStore(subscribe, read, () => '');
  return parseHash(hash);
}

export const goTo = (id: string) => { location.hash = '#' + id; };
