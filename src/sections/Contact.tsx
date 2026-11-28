import { useEffect, useState, type FormEvent } from 'react';
import { CONFIG } from '../config';
import { CONTACT_TYPES, type ContactType } from '../content';
import { Icon, type IconName } from '../components/Icon';
import { Reveal, SectionHead } from '../components/ui';

interface Props { intent: { type: ContactType; n: number } | null }
type Status = { kind: 'ok' | 'bad'; text: string } | null;

function Info({ icon, children }: { icon: IconName; children: React.ReactNode }) {
  return <li><Icon name={icon} size={22} /><span>{children}</span></li>;
}

export function Contact({ intent }: Props) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [type, setType] = useState<ContactType>(CONTACT_TYPES[0]);
  const [msg, setMsg] = useState('');
  const [errors, setErrors] = useState<{ name?: string; phone?: string }>({});
  const [status, setStatus] = useState<Status>(null);

  useEffect(() => { if (intent) setType(intent.type); }, [intent]);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const n = name.trim(), p = phone.trim();
    const errs = {
      name: n ? undefined : 'يرجى كتابة الاسم.',
      phone: p && p.replace(/\D/g, '').length < 7 ? 'رقم الهاتف قصير، يرجى التأكد منه.' : undefined
    };
    setErrors(errs); setStatus(null);
    if (errs.name || errs.phone) {
      (document.getElementById(errs.name ? 'f-name' : 'f-phone') as HTMLElement | null)?.focus();
      return;
    }
    const text = ['السلام عليكم، أنا ' + n, 'أرغب بـ: ' + type, p && 'رقمي: ' + p, msg.trim()].filter(Boolean).join('\n');
    if (CONFIG.whatsapp) {
      window.open(`https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(text)}`, '_blank', 'noopener');
      setStatus({ kind: 'ok', text: `شكراً ${n}. فُتح واتساب برسالتك، يرجى الضغط على «إرسال».` });
    } else if (CONFIG.email) {
      location.href = `mailto:${CONFIG.email}?subject=${encodeURIComponent('رسالة من موقع مؤسسة بسمة أمل')}&body=${encodeURIComponent(text)}`;
      setStatus({ kind: 'ok', text: `شكراً ${n}. فُتح بريدك برسالتك، يرجى الضغط على «إرسال».` });
    } else {
      setStatus({ kind: 'bad', text: 'عذراً، الإرسال من الموقع غير مفعّل حالياً ولم تُرسل رسالتك. يرجى التواصل مع مكتب المؤسسة في دمشق مباشرة.' });
    }
  };

  return (
    <section id="contact" className="section">
      <div className="container contact">
        <div>
          <SectionHead eyebrow="تواصل معنا" title="يسعدنا تواصلكم" lead="اترك رسالتك وسنعاود الاتصال بك في أقرب وقت ممكن." />
          <Reveal>
            <ul className="cinfo">
              <Info icon="pin">{CONFIG.address}</Info>
              {CONFIG.phone && <Info icon="phone"><a href={'tel:' + CONFIG.phone.replace(/[^\d+]/g, '')} dir="ltr">{CONFIG.phone}</a></Info>}
              {CONFIG.email && <Info icon="mail"><a href={'mailto:' + CONFIG.email} dir="ltr">{CONFIG.email}</a></Info>}
            </ul>
          </Reveal>
        </div>

        <Reveal>
          <form className="form" onSubmit={submit} noValidate>
            <div className="field">
              <label htmlFor="f-name">الاسم <em aria-hidden="true">*</em></label>
              <input id="f-name" name="name" autoComplete="name" required value={name} onChange={e => { setName(e.target.value); setErrors(x => ({ ...x, name: undefined })); }} aria-invalid={!!errors.name} aria-describedby="e-name" />
              {errors.name && <span className="field__err" id="e-name">{errors.name}</span>}
            </div>
            <div className="field">
              <label htmlFor="f-phone">رقم الهاتف</label>
              <input id="f-phone" name="phone" type="tel" inputMode="tel" autoComplete="tel" dir="ltr" className="ltr-start" value={phone} onChange={e => { setPhone(e.target.value); setErrors(x => ({ ...x, phone: undefined })); }} aria-invalid={!!errors.phone} aria-describedby="e-phone" />
              {errors.phone && <span className="field__err" id="e-phone">{errors.phone}</span>}
            </div>
            <div className="field">
              <label htmlFor="f-type">طبيعة الطلب</label>
              <select id="f-type" name="type" value={type} onChange={e => setType(e.target.value as ContactType)}>
                {CONTACT_TYPES.map(t => <option key={t}>{t}</option>)}
              </select>
            </div>
            <div className="field">
              <label htmlFor="f-msg">رسالتك</label>
              <textarea id="f-msg" name="message" rows={4} value={msg} onChange={e => setMsg(e.target.value)} />
            </div>
            <button className="btn btn--primary btn--lg" type="submit">إرسال</button>
            <div className={`form__status${status ? ' is-' + status.kind : ''}`} role="status" aria-live="polite">{status?.text}</div>
          </form>
        </Reveal>
      </div>
    </section>
  );
}
