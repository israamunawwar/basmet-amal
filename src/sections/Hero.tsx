import { motion } from 'framer-motion';
import { useApp } from '../app-context';
import { STATS } from '../content';
import { Icon } from '../components/Icon';
import { CountUp, Reveal, Wave } from '../components/ui';

export function Hero() {
  const { openSponsor } = useApp();
  return (
    <>
      <section id="home" className="hero">
        <div className="hero__bg" aria-hidden="true" />
        <div className="blob blob--a" aria-hidden="true" /><div className="blob blob--b" aria-hidden="true" /><div className="blob blob--c" aria-hidden="true" />
        <div className="container hero__grid">
          <motion.div className="hero__copy" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, ease: [0.2, 0.8, 0.2, 1] }}>
            <div className="eyebrow">مؤسسة إنسانية غير ربحية</div>
            <h1>نزرع <span>البسمة</span><br />ونبني <span>الأمل</span></h1>
            <p className="lead">نكفل الأطفال الذين فقدوا السند، ونرمّم المدارس والمنازل التي تخدم أهالي الحي، لتعود الحياة إلى أماكنهم.</p>
            <div className="hero__cta">
              <a className="btn btn--primary btn--lg" href="#donate"><Icon name="heart" size={20} />تبرّع الآن</a>
              <button className="btn btn--outline btn--lg" onClick={openSponsor}>اكفل يتيماً</button>
            </div>
          </motion.div>

          <motion.div className="hero__panel" initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8, delay: 0.1, ease: [0.2, 0.8, 0.2, 1] }}>
            <svg className="hero__arc" viewBox="0 0 400 400" aria-hidden="true">
              <circle cx="200" cy="200" r="150" fill="none" stroke="currentColor" strokeWidth="1.5" />
              <circle cx="200" cy="200" r="190" fill="none" stroke="currentColor" strokeWidth="1.5" strokeDasharray="2 9" strokeLinecap="round" />
            </svg>
            <img src="img/logo.png" width={686} height={757} alt="شعار مؤسسة بسمة أمل الخيرية" />
            <a className="hero__badge" href="#donate">
              <span><b>حملة كفالة ٥٠٠ يتيم</b><small>شارك في الحملة الآن</small></span>
              <Icon name="arrow" size={20} />
            </a>
          </motion.div>
        </div>
      </section>
      <Wave top="var(--teal-50)" bottom="#fff" />

      <section className="stats" aria-label="لمحة سريعة">
        <div className="container">
          <Reveal>
            <dl className="stats__grid">
              {STATS.map(s => (
                <div key={s.label}>
                  <dt>{s.label}</dt>
                  <dd>{'value' in s ? <CountUp to={s.value} /> : s.text}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </section>
    </>
  );
}
