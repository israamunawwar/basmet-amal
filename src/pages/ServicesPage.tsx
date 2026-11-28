import { Icon } from '../components/Icon';
import { Reveal } from '../components/ui';
import { CITIES, SERVICES, SERVICE_COUNT, cityName } from '../data/services';
import { arNum } from '../components/ui';

export function ServicesPage() {
  return (
    <>
      <section className="phero">
        <div className="blob blob--a" aria-hidden="true" /><div className="blob blob--b" aria-hidden="true" />
        <div className="container phero__in">
          <div className="eyebrow">خدماتنا</div>
          <h1>ماذا تقدّم مؤسسة بسمة أمل؟</h1>
          <p className="lead">مؤسسة إنسانية غير ربحية، تعمل في الصحة والغذاء وتعليم القرآن وترميم المدارس والمنازل، في خمس محافظات سورية.</p>
          <ul className="phero__stats">
            <li><b>{arNum(SERVICE_COUNT)}</b><span>خدمة ومشروع</span></li>
            <li><b>{arNum(SERVICES.length)}</b><span>مجالات عمل</span></li>
            <li><b>{arNum(CITIES.filter(c => c.center).length)}</b><span>محافظات</span></li>
          </ul>
        </div>
      </section>

      <section className="section section--soft svc">
        <div className="container svc__grid">
          {SERVICES.map((g, i) => (
            <Reveal key={g.id} delay={(i % 2) * 0.08}>
              <article className={`sgroup sgroup--${g.id}`}>
                <header>
                  <span className="sgroup__icon"><Icon name={g.icon} size={26} /></span>
                  <div><h2>{g.title}</h2><p>{g.lead}</p></div>
                </header>
                <ul>
                  {g.items.map(it => (
                    <li key={it.text + it.city}>
                      <span>{it.text}</span>
                      <a className="chip" href="#locations"><Icon name="pin" size={14} />{cityName(it.city)}</a>
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>
        <div className="container svc__cta">
          <a className="btn btn--primary btn--lg" href="#locations"><Icon name="pin" size={20} />شاهد أماكن تواجدنا على الخريطة</a>
        </div>
      </section>
    </>
  );
}
