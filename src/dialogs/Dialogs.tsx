import { motion, type Variants } from 'framer-motion';
import { useApp } from '../app-context';
import { PROJECTS, JOURNEY } from '../content';
import { Modal } from '../components/Modal';
import { Icon } from '../components/Icon';
import { ModelViewer } from '../components/Viewer';
import { CountUp, arNum } from '../components/ui';
import { goTo } from '../hooks/useRoute';
import { cityName, SERVICES, type CityKey } from '../data/services';
import { TONES, type OrbKind } from '../three/tones';

export function SponsorDialog({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { openContact } = useApp();
  return (
    <Modal open={open} onClose={onClose} eyebrow="كفالة الأيتام" title="اكفل يتيماً">
      <p className="modal__lead">تؤمّن كفالتك الشهرية لطفل من قائمة الانتظار احتياجاته الأساسية، وتصلك تقارير دورية عن حالته.</p>
      <dl className="mini">
        <div><dt>قيمة الكفالة الشهرية</dt><dd>—</dd></div>
        <div><dt>هدف الحملة</dt><dd>{arNum(500)}</dd></div>
        <div><dt>على قائمة الانتظار</dt><dd>—</dd></div>
      </dl>
      <p className="note">الأرقام التي تظهر بالرمز «—» ستضيفها المؤسسة قريباً.</p>
      <button className="btn btn--primary btn--lg" onClick={() => { onClose(); openContact('أرغب بكفالة يتيم'); }}>تعبئة طلب الكفالة</button>
    </Modal>
  );
}

/** the two cards slide out from the middle (where the sphere just split) to their places */
const cardV: Variants = {
  hidden: (i: number) => ({ opacity: 0, scale: 0.3, x: i === 0 ? '-46%' : '46%' }),
  show: (i: number) => ({ opacity: 1, scale: 1, x: '0%', transition: { type: 'spring', stiffness: 130, damping: 17, delay: i * 0.07 } })
};
const listV: Variants = { hidden: {}, show: {} };

interface Props { kind: OrbKind; revealed: boolean; closeNow: () => void }

export function OrbCards({ kind, revealed, closeNow }: Props) {
  return (
    <motion.div className="cards2" variants={listV} initial="hidden" animate={revealed ? 'show' : 'hidden'}>
      {kind === 'restore' && <RestoreCards closeNow={closeNow} />}
      {kind === 'orphans' && <OrphanCards revealed={revealed} closeNow={closeNow} />}
      {(kind === 'health' || kind === 'kitchens' || kind === 'quran') && <ServiceCards kind={kind} closeNow={closeNow} />}
    </motion.div>
  );
}

function RestoreCards({ closeNow }: { closeNow: () => void }) {
  const { openContact } = useApp();
  return (
    <>
      {PROJECTS.map((p, i) => (
        <motion.article className="pcard" key={p.kind} variants={cardV} custom={i}>
          <ModelViewer kind={p.kind} label={`مجسّم ثلاثي الأبعاد: ${p.title}`} />
          <div className="pcard__body">
            <div className="eyebrow">أعمال الترميم</div>
            <h3>{p.title}</h3>
            <p className="pcard__place"><Icon name="pin" size={16} />{p.place}</p>
            <p>{p.desc}</p>
            <ul className="checks">{p.works.map(w => <li key={w}>{w}</li>)}</ul>
            <div className="pcard__foot">
              <button className="btn btn--primary" onClick={() => { closeNow(); openContact('أرغب بالتبرع أو دعم أحد المشاريع'); }}>ادعم هذا المشروع</button>
            </div>
          </div>
        </motion.article>
      ))}
    </>
  );
}

function OrphanCards({ revealed, closeNow }: { revealed: boolean; closeNow: () => void }) {
  const { openSponsor } = useApp();
  return (
    <>
      <motion.article className="pcard" variants={cardV} custom={0}>
        <ModelViewer kind="heart" label="مجسّم ثلاثي الأبعاد: قلب" />
        <div className="pcard__body">
          <div className="eyebrow">عن الكفالة</div>
          <h3>كفالة الأيتام</h3>
          <p>كفالة مستمرة تؤمّن للطفل حياة كريمة ومتابعة حقيقية، وليست مساعدة لمرة واحدة.</p>
          <ol className="steps">
            {JOURNEY.map((s, i) => <li key={s.title}><span>{arNum(i + 1)}</span><div><b>{s.title}</b><small>{s.text}</small></div></li>)}
          </ol>
          <p className="note">نصوص الخطوات مبدئية وتخضع لمراجعة المؤسسة.</p>
        </div>
      </motion.article>
      <motion.article className="pcard" variants={cardV} custom={1}>
        <ModelViewer kind="campaign" label="مجسّم ثلاثي الأبعاد: خمسمئة نقطة تمثل أطفال الحملة" />
        <div className="pcard__body">
          <div className="eyebrow">حملة</div>
          <h3>حملة كفالة ٥٠٠ يتيم</h3>
          <p>كل نقطة في المجسّم تمثّل طفلاً من الأطفال الخمسمئة الذين نسعى إلى تأمين كافل لهم.</p>
          <dl className="mini">
            <div className="is-hi"><dt>هدف الحملة</dt><dd>{revealed ? <CountUp to={500} /> : arNum(0)}</dd></div>
            <div><dt>مكفولون</dt><dd>—</dd></div>
            <div><dt>بالانتظار</dt><dd>—</dd></div>
          </dl>
          <p className="strong">ما يزال هناك أطفال ينتظرون كافلاً.</p>
          <div className="pcard__foot">
            <span className="note">الأرقام «—» ستضيفها المؤسسة.</span>
            <button className="btn btn--accent" onClick={() => { closeNow(); openSponsor(); }}>اكفل يتيماً</button>
          </div>
        </div>
      </motion.article>
    </>
  );
}

/** a service orb: card one lists what the foundation does, card two shows where and how to help */
function ServiceCards({ kind, closeNow }: { kind: 'health' | 'kitchens' | 'quran'; closeNow: () => void }) {
  const { openContact } = useApp();
  const tone = TONES[kind];
  const group = SERVICES.find(g => g.id === kind)!;
  const cities = [...new Set(group.items.map(i => i.city))] as CityKey[];
  return (
    <>
      <motion.article className="pcard" variants={cardV} custom={0}>
        <div className={`pband pband--${kind}`}><span className="pband__icon"><Icon name={group.icon} size={34} /></span></div>
        <div className="pcard__body">
          <div className="eyebrow">خدماتنا</div>
          <h3>{tone.title}</h3>
          <p>{group.lead}</p>
          <ul className="svlist">
            {group.items.map(it => (
              <li key={it.text + it.city}><span>{it.text}</span><em><Icon name="pin" size={13} />{cityName(it.city)}</em></li>
            ))}
          </ul>
        </div>
      </motion.article>
      <motion.article className="pcard" variants={cardV} custom={1}>
        <div className={`pband pband--${kind} pband--alt`}><span className="pband__icon"><Icon name="pin" size={34} /></span></div>
        <div className="pcard__body">
          <div className="eyebrow">أماكن العمل</div>
          <h3>أين نقدّم هذه الخدمة؟</h3>
          <ul className="svcities">
            {cities.map(c => (
              <li key={c}><b>{cityName(c)}</b><span>{arNum(group.items.filter(i => i.city === c).length)} {group.items.filter(i => i.city === c).length === 1 ? 'خدمة' : 'خدمات'}</span></li>
            ))}
          </ul>
          <div className="pcard__foot">
            <button className="btn btn--outline" onClick={() => { closeNow(); goTo('locations'); }}>عرض الخريطة</button>
            <button className="btn btn--primary" onClick={() => { closeNow(); openContact('أرغب بالتبرع أو دعم أحد المشاريع'); }}>ادعم هذه الخدمة</button>
          </div>
        </div>
      </motion.article>
    </>
  );
}
