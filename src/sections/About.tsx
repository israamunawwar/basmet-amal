import { useApp } from '../app-context';
import { TEAM, VALUES } from '../content';
import { Icon } from '../components/Icon';
import { Reveal, SectionHead } from '../components/ui';

export function About() {
  return (
    <section id="about" className="section">
      <div className="container">
        <SectionHead eyebrow="من نحن" title="مؤسسة إنسانية قريبة من الناس" />
        <div className="about">
          <Reveal className="about__text">
            <p>مؤسسة إنسانية غير ربحية، لها مراكز في دمشق واللاذقية وحلب وحمص ودير الزور، تُعنى برعاية الأطفال فاقدي الرعاية الأسرية والأيتام المكفولين، وبترميم الأماكن التي تخدمهم وتخدم أهالي الحي.</p>
            <blockquote>
              <p>لأنّ طفولتهم مسؤوليتنا.. ولأنّكم طاقة البلد وبُناتها!</p>
              <cite>مؤسسة بسمة أمل</cite>
            </blockquote>
          </Reveal>
          <ul className="values">
            {VALUES.map((v, i) => (
              <li key={v.title}>
                <Reveal delay={i * 0.08}>
                  <div className="value">
                    <span className="value__icon"><Icon name={v.icon} size={24} /></span>
                    <div><h3>{v.title}</h3><p>{v.text}</p></div>
                  </div>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

/** vision & mission, then the volunteer team */
export function Team() {
  const { openContact } = useApp();
  return (
    <section id="team" className="section section--soft">
      <div className="container">
        <SectionHead eyebrow="رؤيتنا ورسالتنا" title="نرعى الأطفال، ونبني بيئة تحتضنهم" />
        <Reveal>
          <p className="mission">نحن في مؤسسة بسمة أمل نكرّس جهودنا لرعاية ودعم الأطفال فاقدي الرعاية الأسرية والأيتام المكفولين، ونعمل جاهدين لتأمين بيئة حاضنة لهم عبر كادر متخصص مدعوم برواتب شهرية ثابتة.</p>
        </Reveal>

        <div className="team">
          <Reveal className="team__intro">
            <div className="eyebrow">فريقنا التطوعي</div>
            <h3>فرصة تطوعية استثنائية لصناعة الأثر وتطوير المهارات</h3>
            <p>يضم فريقنا نخبة من شباب وصبايا البلد الطموحين الذين يسعون لتقديم:</p>
            <button className="btn btn--accent btn--lg" onClick={() => openContact('أرغب بالتطوع')}>انضم إلى فريقنا</button>
          </Reveal>
          <ul className="team__list">
            {TEAM.map((t, i) => (
              <li key={t.title}>
                <Reveal delay={i * 0.08}>
                  <div className="tcard"><span className="value__icon"><Icon name={t.icon} size={24} /></span><p>{t.title}</p></div>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
