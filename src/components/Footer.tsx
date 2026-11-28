import { NAV } from '../content';
import { SOCIAL } from '../config';
import { Icon } from './Icon';
import { Wave } from './ui';

export function Footer({ soft = false }: { soft?: boolean }) {
  return (
    <>
    <Wave top={soft ? 'var(--bg-soft)' : '#fff'} bottom="var(--navy-900)" />
    <footer className="footer">
      <div className="container">
        <div className="footer__grid">
          <div className="footer__brand">
            <img src="img/logo-light.png" width={686} height={757} alt="" loading="lazy" />
            <div>
              <b>مؤسسة بسمة أمل الخيرية</b>
              <p>نزرع البسمة ونبني الأمل.<br /><span lang="en">We plant smiles and build hope.</span></p>
            </div>
          </div>
          <nav aria-label="روابط التذييل">
            <h3>الموقع</h3>
            <ul>
              {NAV.map(n => <li key={n.id}><a href={`#${n.id}`}>{n.label}</a></li>)}
              <li><a href="#donate">تبرّع</a></li>
            </ul>
          </nav>
          <div>
            <h3>تابعنا</h3>
            <ul className="footer__social">
              {SOCIAL.map(s => (
                <li key={s.id}><a href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.name}><Icon name={s.id} size={20} /></a></li>
              ))}
            </ul>
          </div>
        </div>
        <div className="footer__bottom">© ٢٠٢٦ مؤسسة بسمة أمل الخيرية — دمشق. جميع الحقوق محفوظة.</div>
      </div>
    </footer>
    </>
  );
}
