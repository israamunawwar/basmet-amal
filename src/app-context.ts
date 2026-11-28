import { createContext, useContext } from 'react';
import type { ContactType } from './content';

export interface AppActions {
  openSponsor: () => void;
  /** scrolls to the contact form, optionally pre-selecting what the visitor wants */
  openContact: (type?: ContactType) => void;
}

export const AppContext = createContext<AppActions>({ openSponsor: () => {}, openContact: () => {} });
export const useApp = () => useContext(AppContext);
