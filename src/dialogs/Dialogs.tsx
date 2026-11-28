import { motion, type Variants } from 'framer-motion';
import { useApp } from '../app-context';
import { PROJECTS, STAGES, JOURNEY } from '../content';
import { Modal } from '../components/Modal';
import { ModelViewer } from '../components/Viewer';
import { CountUp, arNum } from '../components/ui';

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

type OrbKey = 'restore' | 'orphans';

/** the two cards slide out from the middle (where the sphere just split) to their places */
const cardV: Variants = {
  hidden: (i: number) => ({ opacity: 0, scale: 0.3, x: i === 0 ? '-46%' : '46%' }),
  show: (i: number) => ({ opacity: 1, scale: 1, x: '0%', transition: { type: 'spring', stiffness: 130, damping: 17, delay: i * 0.07 } })
};
const listV: Variants = { hidden: {}, show: {} };

export function OrbCards({ kind, revealed, closeNow }: { kind: OrbKey; revealed: boolean; closeNow: () => void }) {
  const { openContact, openSponsor } = useApp();
  const restore = kind === 'restore';
  return (
    <motion.div className="cards2" variants={listV} initial="hidden" animate={revealed ? 'show' : 'hidden'}>
      {restore && PROJECTS.map((p, i) => (
        <motion.article className="pcard" key={p.kind} variants={cardV} custom={i}>
          <ModelViewer kind={p.kind} label={`مجسّم ثلاثي الأبعاد: ${p.title}`} />
          <div className="pcard__body">
            <div className="eyebrow">مشروع ترميم</div>
            <h3>{p.title}</h3>
            <p className="pcard__place">{p.place}</p>
            <p>{p.desc}</p>
            <ul className="checks">{p.works.map(w => <li key={w}>{w}</li>)}</ul>
            <ol className="stages" aria-label="مراحل المشروع">{STAGES.map(s => <li key={s}>{s}</li>)}</ol>
            <div className="pcard__foot">
              <span className="badge">تفاصيل المشروع قيد الإعداد</span>
              <button className="btn btn--primary" onClick={() => { closeNow(); openContact('أرغب بالتبرع أو دعم مشروع ترميم'); }}>ادعم هذا المشروع</button>
            </div>
          </div>
        </motion.article>
      ))}
      {!restore && (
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
      )}
    </motion.div>
  );
}
