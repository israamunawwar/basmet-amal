import { useState } from 'react';
import { Icon } from '../components/Icon';
import { arNum } from '../components/ui';
import { CITIES, SERVICES, cityName, type CityKey } from '../data/services';
import { GOVS, MAP_H, MAP_W, PTS } from '../data/syriaMap';

const servicesIn = (k: CityKey) => SERVICES.flatMap(g => g.items.filter(i => i.city === k).map(i => ({ ...i, group: g.title })));

export function LocationsPage() {
  const [sel, setSel] = useState<CityKey>('damascus');
  const items = servicesIn(sel);
  const cur = CITIES.find(c => c.key === sel)!;

  return (
    <>
      <section className="phero">
        <div className="blob blob--a" aria-hidden="true" /><div className="blob blob--b" aria-hidden="true" />
        <div className="container phero__in">
          <div className="eyebrow">أماكن تواجدنا</div>
          <h1>مراكزنا في خمس محافظات سورية</h1>
          <p className="lead">دمشق واللاذقية وحلب وحمص ودير الزور. اضغط على أي نقطة في الخريطة لترى ما نقدّمه هناك.</p>
        </div>
      </section>

      <section className="section section--soft">
        <div className="container locs">
          <div className="map">
            <svg viewBox={`-10 -10 ${MAP_W + 20} ${MAP_H + 20}`} role="group" aria-label="خريطة سوريا ومراكز المؤسسة">
              <defs>
                <linearGradient id="gv" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#5BB09C" /><stop offset="1" stopColor="#2F7564" /></linearGradient>
                <filter id="gl" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="5" /></filter>
              </defs>
              {GOVS.map(g => {
                const c = CITIES.find(c => c.gov === g.name);
                const cls = c ? (c.center ? 'gov gov--center' : 'gov gov--site') : 'gov';
                return <path key={g.name} d={g.d} className={`${cls}${c?.key === sel ? ' is-sel' : ''}`} onClick={c ? () => setSel(c.key) : undefined} />;
              })}
              {CITIES.map(c => {
                const [x, y] = PTS[c.key];
                const on = c.key === sel;
                return (
                  <g key={c.key} className={`pin${on ? ' is-sel' : ''}${c.center ? '' : ' pin--site'}`} transform={`translate(${x} ${y})`}
                    role="button" tabIndex={0} aria-pressed={on} aria-label={c.name}
                    onClick={() => setSel(c.key)} onKeyDown={e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setSel(c.key); } }}>
                    <circle className="pin__glow" r="18" />
                    <circle className="pin__pulse" r="8" />
                    <circle className="pin__dot" r="7" />
                    <text className="pin__label" y="-16" textAnchor="middle">{c.name}</text>
                  </g>
                );
              })}
            </svg>
            <ul className="legend">
              <li><i className="lg lg--c" />محافظة فيها مراكز</li>
              <li><i className="lg lg--s" />مشاريع ترميم</li>
            </ul>
          </div>

          <aside className="locpanel" aria-live="polite">
            <div className="locpanel__tabs" role="tablist" aria-label="اختر المدينة">
              {CITIES.map(c => (
                <button key={c.key} role="tab" aria-selected={c.key === sel} className={c.key === sel ? 'is-on' : ''} onClick={() => setSel(c.key)}>{c.name}</button>
              ))}
            </div>
            <h2><Icon name="pin" size={24} />{cityName(sel)}<small>{cur.center ? 'مركز للمؤسسة' : 'مشاريع ترميم'}</small></h2>
            {items.length === 0 && <p className="note">لا توجد خدمات مضافة لهذه المدينة بعد.</p>}
            <ul className="locpanel__list">
              {items.map(i => <li key={i.text + i.group}><b>{i.text}</b><span>{i.group}</span></li>)}
            </ul>
            <p className="locpanel__count">{arNum(items.length)} {items.length === 1 ? 'خدمة' : 'خدمات'} في {cityName(sel)}</p>
          </aside>
        </div>
      </section>
    </>
  );
}
