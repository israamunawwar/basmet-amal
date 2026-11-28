import { Hero } from '../sections/Hero';
import { About } from '../sections/About';
import { Involve, Journey, Work } from '../sections/Work';
import { Social } from '../sections/Social';
import { Contact } from '../sections/Contact';
import type { ContactType } from '../content';

export function HomePage({ intent }: { intent: { type: ContactType; n: number } | null }) {
  return (
    <>
      <Hero />
      <About />
      <Work />
      <Journey />
      <Involve />
      <Social />
      <Contact intent={intent} />
    </>
  );
}
