import { SOCIAL } from '../config';
import { Icon } from '../components/Icon';
import { Reveal, SectionHead } from '../components/ui';

export function Social() {
  return (
    <section id="social" className="section section--soft">
      <div className="container">
        <SectionHead eyebrow="تابعنا" title="تابع أعمالنا أولاً بأول" lead="نشارك أخبار المشاريع والفعاليات وصورها على صفحاتنا الرسمية." />
        <ul className="social">
          {SOCIAL.map((s, i) => (
            <li key={s.id}>
              <Reveal delay={i * 0.06}>
                <a className={`scard scard--${s.id}`} href={s.href} target="_blank" rel="noopener noreferrer">
                  <span className="scard__icon"><Icon name={s.id} size={26} /></span>
                  <span className="scard__text"><b>{s.name}</b><small>{s.hint}</small></span>
                  <Icon name="arrow" size={20} className="scard__arrow" />
                </a>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
