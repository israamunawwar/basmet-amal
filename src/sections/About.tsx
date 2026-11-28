import { VALUES } from '../content';
import { Icon } from '../components/Icon';
import { Reveal, SectionHead } from '../components/ui';

export function About() {
  return (
    <section id="about" className="section">
      <div className="container">
        <SectionHead eyebrow="من نحن" title="مؤسسة إنسانية قريبة من الناس" />
        <div className="about">
          <Reveal className="about__text">
            <p>مؤسسة إنسانية تطوعية، لها مراكز في دمشق واللاذقية وحلب وحمص ودير الزور، تُعنى برعاية الأطفال فاقدي الرعاية الأسرية والأيتام المكفولين، وبترميم الأماكن التي تخدمهم وتخدم أهل الحي.</p>
            <p>يقوم عملنا على فريق من المتطوعين من أبناء البلد، ونؤمن بأن الكفالة مسؤولية طويلة الأمد وليست مساعدة عابرة؛ لذلك نتابع كل طفل بزيارات دورية ونُطلع الكافل على حالته بتقارير منتظمة.</p>
            <blockquote>
              <p>الكفالة مسؤولية طويلة، وليست مساعدة لمرة واحدة.</p>
              <cite>فريق بسمة أمل</cite>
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
