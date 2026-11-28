import { useEffect, useState } from 'react';
import { NAV } from '../content';
import type { Tab } from '../hooks/useRoute';
import { useScrollSpy } from '../hooks/useEnv';
import { Icon } from './Icon';

const IDS = NAV.map(n => n.id);

export function Header({ tab }: { tab: Tab }) {
  const [open, setOpen] = useState(false);
  const spy = useScrollSpy(IDS, tab === 'home');
  const active = tab === 'donate' ? 'donate' : spy;
  const close = () => setOpen(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') close(); };
    addEventListener('keydown', onKey);
    return () => removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <header className="header">
      <div className="container header__bar">
        <a className="brand" href="#home" onClick={close}>
          <img src="img/logo-mark.png" width={240} height={212} alt="" />
          <span>
            <b>مؤسسة بسمة أمل الخيرية</b>
            <small lang="en">We plant smiles and build hope</small>
          </span>
        </a>

        <nav id="main-nav" className={`nav${open ? ' is-open' : ''}`} aria-label="القائمة الرئيسية">
          {NAV.map(n => (
            <a key={n.id} href={`#${n.id}`} onClick={close} aria-current={active === n.id ? 'true' : undefined}>{n.label}</a>
          ))}
          <a className="btn btn--primary nav__donate" href="#donate" onClick={close} aria-current={active === 'donate' ? 'page' : undefined}>
            <Icon name="heart" size={18} />تبرّع
          </a>
        </nav>

        <a className="btn btn--primary header__donate" href="#donate" aria-current={active === 'donate' ? 'page' : undefined}>
          <Icon name="heart" size={18} />تبرّع
        </a>
        <button className="icon-btn header__menu" aria-label={open ? 'إغلاق القائمة' : 'فتح القائمة'} aria-expanded={open} aria-controls="main-nav" onClick={() => setOpen(o => !o)}>
          <Icon name={open ? 'close' : 'menu'} />
        </button>
      </div>
    </header>
  );
}
