import { useApp } from '../app-context';
import { Icon } from './Icon';

/** Phones are the main audience: the two key actions stay one tap away at the bottom of the screen. */
export function MobileBar() {
  const { openSponsor } = useApp();
  return (
    <div className="mbar">
      <a className="btn btn--primary" href="#donate"><Icon name="heart" size={18} />تبرّع الآن</a>
      <button className="btn btn--accent" onClick={openSponsor}>اكفل يتيماً</button>
    </div>
  );
}
