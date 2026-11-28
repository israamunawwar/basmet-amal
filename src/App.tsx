import { useCallback, useLayoutEffect, useMemo, useState } from 'react';
import { MotionConfig, motion } from 'framer-motion';
import { AppContext, type AppActions } from './app-context';
import type { ContactType } from './content';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { MobileBar } from './components/MobileBar';
import { SponsorDialog } from './dialogs/Dialogs';
import { goTo, useRoute } from './hooks/useRoute';
import { HomePage } from './pages/HomePage';
import { DonatePage } from './pages/DonatePage';
import { ServicesPage } from './pages/ServicesPage';
import { LocationsPage } from './pages/LocationsPage';

export default function App() {
  const { tab, section } = useRoute();
  const [sponsor, setSponsor] = useState(false);
  const [intent, setIntent] = useState<{ type: ContactType; n: number } | null>(null);

  // A new tab starts at the top; a section link from the other tab scrolls to its section once it is mounted.
  useLayoutEffect(() => {
    scrollTo({ top: 0, behavior: 'auto' });
    if (tab === 'home' && section) {
      requestAnimationFrame(() => document.getElementById(section)?.scrollIntoView({ behavior: 'auto' }));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [tab]);

  const openContact = useCallback((type?: ContactType) => {
    setSponsor(false);
    if (type) setIntent(i => ({ type, n: (i?.n ?? 0) + 1 }));
    if (location.hash === '#contact') document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
    else goTo('contact');
  }, []);
  const actions = useMemo<AppActions>(() => ({ openSponsor: () => setSponsor(true), openContact }), [openContact]);

  return (
    <MotionConfig reducedMotion="user">
      <AppContext.Provider value={actions}>
        <a className="skip" href="#main" onClick={e => { e.preventDefault(); document.getElementById('main')?.focus(); }}>تخطَّ إلى المحتوى</a>
        <Header tab={tab} />
        <main id="main" tabIndex={-1}>
          <motion.div key={tab} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.3 }}>
            {tab === 'donate' ? <DonatePage /> : tab === 'services' ? <ServicesPage /> : tab === 'locations' ? <LocationsPage /> : <HomePage intent={intent} />}
          </motion.div>
        </main>
        <Footer soft={tab !== 'home'} />
        {tab === 'home' && <MobileBar />}
        <SponsorDialog open={sponsor} onClose={() => setSponsor(false)} />
      </AppContext.Provider>
    </MotionConfig>
  );
}
