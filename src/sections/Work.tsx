import { useApp } from '../app-context';
import { CENTERS, INVOLVE, JOURNEY, WORK } from '../content';
import { Icon } from '../components/Icon';
import { arNum, Reveal, SectionHead } from '../components/ui';

export function Work() {
  const { openSponsor } = useApp();
  return (
    <section id="work" className="section section--navy">
      <div className="container">
        <SectionHead light eyebrow="مجالات عملنا" title="ما الذي نعمل عليه؟" lead="كل مشروع يبدأ من حاجة حقيقية، وينتهي بأثر يراه الناس في حياتهم اليومية." />
        <ul className="work">
          {WORK.map((w, i) => (
            <li key={w.title} className={w.featured ? 'work__item work__item--featured' : 'work__item'}>
              <Reveal delay={(i % 4) * 0.06}>
                <article className="wcard">
                  <span className="wcard__icon"><Icon name={w.icon} size={w.featured ? 28 : 22} /></span>
                  <h3>{w.title}</h3>
                  <p>{w.text}</p>
                  {w.featured === 'sponsor' && <button className="wcard__link" onClick={openSponsor}>ابدأ الكفالة <Icon name="arrow" size={18} /></button>}
                  {w.featured === 'donate' && <a className="wcard__link" href="#donate">اطّلع على المشاريع <Icon name="arrow" size={18} /></a>}
                </article>
              </Reveal>
            </li>
          ))}
        </ul>
        <div className="work__more"><a className="btn btn--accent" href="#services">كل خدماتنا</a><a className="btn btn--light" href="#locations">أماكن تواجدنا</a></div>
        <div className="centers">
          <h3>مراكزنا في المحافظات</h3>
          <ul>{CENTERS.map(c => <li key={c}>{c}</li>)}</ul>
        </div>
      </div>
    </section>
  );
}

export function Journey() {
  return (
    <section className="section section--soft">
      <div className="container">
        <SectionHead eyebrow="رحلة الكفالة" title="كيف تصل كفالتك إلى الطفل؟" />
        <ol className="journey">
          {JOURNEY.map((s, i) => (
            <li key={s.title}>
              <Reveal delay={i * 0.08}>
                <span className="journey__num">{arNum(i + 1)}</span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </Reveal>
            </li>
          ))}
        </ol>
        <p className="note">نصوص الخطوات مبدئية وتخضع لمراجعة المؤسسة.</p>
      </div>
    </section>
  );
}

export function Involve() {
  const { openSponsor, openContact } = useApp();
  const act = (a: (typeof INVOLVE)[number]['action']) => {
    if (a === 'sponsor') openSponsor();
    else if (a === 'volunteer') openContact('أرغب بالشراكة أو الدعم المؤسسي');
  };
  return (
    <section id="help" className="section">
      <div className="container">
        <SectionHead eyebrow="كيف تساعد" title="طرق متعددة لتكون جزءاً من البسمة" />
        <div className="involve">
          {INVOLVE.map((c, i) => (
            <Reveal key={c.title} delay={i * 0.08}>
              <article className="icard">
                <span className="icard__icon"><Icon name={c.icon} size={24} /></span>
                <h3>{c.title}</h3>
                <p>{c.text}</p>
                {c.action === 'donate'
                  ? <a className="btn btn--outline" href="#donate">{c.cta}</a>
                  : <button className="btn btn--outline" onClick={() => act(c.action)}>{c.cta}</button>}
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
