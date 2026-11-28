import { Hero } from '../sections/Hero';
import { About, Team } from '../sections/About';
import { Involve, Journey, Work } from '../sections/Work';
import { Social } from '../sections/Social';
import { Contact } from '../sections/Contact';
import { Wave } from '../components/ui';
import type { ContactType } from '../content';

export function HomePage({ intent }: { intent: { type: ContactType; n: number } | null }) {
  return (
    <>
      <Hero />
      <About />
      <Team />
      <Wave top="#fff" bottom="var(--navy-900)" />
      <Work />
      <Wave top="var(--navy-900)" bottom="var(--bg-soft)" />
      <Journey />
      <Involve />
      <Social />
      <Contact intent={intent} />
    </>
  );
}
