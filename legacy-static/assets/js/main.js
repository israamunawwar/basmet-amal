/* Basmet Amal Charity — site behaviour
   circles that grow, spin, split and open into cards; modals; header; contact form */
(function () {
'use strict';

/* =========================================================
   CONFIG — عبّي معلومات التواصل هون بس، وكل الموقع بيتحدّث
   whatsapp: الرقم بالصيغة الدولية بدون + ولا أصفار بالبداية، مثال: 963912345678
   ========================================================= */
const CONFIG = {
  address: 'مكتب دمشق',
  phone: '',
  email: 'support@basmet.org',
  whatsapp: ''
};
const ar = n => Number(n).toLocaleString('ar-EG');
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

const projects = {
  mosque: { title:'ترميم مسجد', place:'اسم المسجد والمنطقة — يُضاف', desc:'هون بينكتب وصف مختصر: حالة المسجد قبل الترميم، وشو تم إنجازه، وأثره على أهل الحي.', works:['أعمال البناء والتدعيم','الكهرباء والإنارة','الدهان والتجهيز الداخلي'],
    icon:'<path d="M14 56V34a18 18 0 0 1 36 0v22M32 16v-6M8 56h48M26 56V44a6 6 0 0 1 12 0v12M54 56V24"/>' },
  orphanage: { title:'ترميم ميتم', place:'اسم الميتم والمنطقة — يُضاف', desc:'هون بينكتب وصف مختصر: حالة الميتم قبل الترميم، وشو تغيّر بحياة الأطفال بعدها.', works:['غرف النوم والمرافق','التدفئة والعزل','مساحة اللعب والدراسة'],
    icon:'<path d="M8 56h48M12 56V28l20-14 20 14v28M26 56V42h12v14M20 34h6M38 34h6"/>' }
};
const steps = [
  ['دراسة الحالة','منتعرّف على الطفل ووضعو العائلي والمعيشي.'],
  ['التسجيل بالقائمة','بينسجّل الطفل بقائمة الانتظار بعد استكمال أوراقو.'],
  ['ربط الطفل بكافل','منربط كل طفل بكافل بيتابع معو بشكل شهري.'],
  ['متابعة وتقارير','زيارات دورية وتقرير للكافل عن حالة الطفل.']
];
const stages = ['تقييم الأضرار','التخطيط والتكلفة','التنفيذ','التسليم'];

/* ---------- 3D viewers (Mini3D, no external library) ---------- */
let viewers = [];
function mountViewer(box, kind) {
  try {
    const model = window.BasmaModels[kind]();
    const v = new window.Mini3D.Viewer(box, model.mesh, { target: model.target, radius: model.radius, pitch: model.pitch, reduce: reduce });
    const fb = box.querySelector('.fallback'); if (fb) fb.remove();
    return { stop: () => v.destroy() };
  } catch (err) { console.error(err); return null; }
}

/* ---------- card content ---------- */
const icons = {
  mosque:'<path d="M14 56V34a18 18 0 0 1 36 0v22M32 16v-6M8 56h48M26 56V44a6 6 0 0 1 12 0v12M54 56V24"/>',
  orphanage:'<path d="M8 56h48M12 56V28l20-14 20 14v28M26 56V42h12v14M20 34h6M38 34h6"/>',
  heart:'<path d="M32 50c-6-4-16-10-16-18 0-8 10-10 16-2 6-8 16-6 16 2 0 8-10 14-16 18z"/>',
  campaign:'<circle cx="32" cy="32" r="18"/><circle cx="32" cy="32" r="6"/>'
};
const view = kind => `<div class="view" data-3d="${kind}"><div class="fallback"><svg width="96" height="96" viewBox="0 0 64 64" fill="none" stroke="#4A9483" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons[kind]}</svg></div><span class="drag">اسحب لتدوير المجسّم</span></div>`;
const sets = {
  restore: { tag:'الدائرة الأولى', title:'أعمال الترميم', cls:'s-teal', cards: () => Object.entries(projects).map(([k,p]) => `
<article class="card3">${view(k)}
<div class="in"><div class="tag">مشروع ترميم</div><h3>${esc(p.title)}</h3><p>${esc(p.place)}</p><p>${esc(p.desc)}</p>
<div class="row"><span class="note">الحالة: تُضاف</span><button class="btn" data-open="${k}">التفاصيل</button></div></div></article>`).join('') },
  orphans: { tag:'الدائرة التانية', title:'كفالة الأيتام', cls:'s-lime', cards: () => `
<article class="card3">${view('heart')}
<div class="in"><div class="tag">عن الكفالة</div><h3>كفالة الأيتام</h3><p>كفالة مستمرة بتأمّن للطفل حياة كريمة، ومتابعة حقيقية مو بس مساعدة لمرة وحدة.</p>
<ol class="slist">${steps.map(([t,d],i)=>`<li><span class="num">${ar(i+1)}</span><div><b>${esc(t)}</b><span>${esc(d)}</span></div></li>`).join('')}</ol>
<p class="note">نصوص الخطوات مبدئية، بتتأكد من المؤسسة.</p></div></article>
<article class="card3">${view('campaign')}
<div class="in"><div class="tag">حملة</div><h3>حملة كفالة ٥٠٠ يتيم</h3><p>كل نقطة بالمجسّم فوق طفل من الـ٥٠٠ يلي بدنا نأمّنلن كافل.</p>
<div class="ministats"><div class="hi"><span class="n" data-count="500">٠</span><span>هدف الحملة</span></div><div><span class="n">—</span><span>مكفولين</span></div><div><span class="n">—</span><span>بالانتظار</span></div></div>
<p style="font-weight:700;color:var(--limeInk)">في أطفال لسّا عم يستنّوا كافل.</p>
<div class="row"><span class="note">الأرقام «—» بتنضاف من المؤسسة</span><button class="btn navy pulse" data-open="sponsor">اكفل يتيم</button></div></div></article>` }
};

/* ---------- a11y helpers: hide the page behind overlays, keep Tab inside them ---------- */
const pageParts = ['top','main'].map(id => document.getElementById(id)).concat([document.querySelector('footer')]);
const setBackdropInert = on => pageParts.forEach(el => el && (on ? el.setAttribute('inert','') : el.removeAttribute('inert')));
const FOCUSABLE = 'a[href],button:not([disabled]),input,select,textarea,[tabindex]:not([tabindex="-1"])';
function trapTab(e, root) {
  if (e.key !== 'Tab') return;
  const items = [...root.querySelectorAll(FOCUSABLE)].filter(el => el.offsetParent !== null || el === document.activeElement);
  if (!items.length) return;
  const first = items[0], last = items[items.length-1];
  if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
  else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
}

/* ---------- grow, spin, split, open ---------- */
const fx = document.getElementById('fx'), fly = document.getElementById('fly'), cards = document.getElementById('cards');
const halves = fly.querySelectorAll('.half');
let current = null, origin = null, raf = 0, timers = [];
const later = (fn, ms) => timers.push(setTimeout(fn, reduce ? 0 : ms));
const place = (r) => { fly.style.left = r.left+'px'; fly.style.top = r.top+'px'; fly.style.width = r.width+'px'; fly.style.height = r.height+'px'; };

function countUp(root){
  cancelAnimationFrame(raf);
  root.querySelectorAll('[data-count]').forEach(el => {
    const target = +el.dataset.count;
    if (reduce) { el.textContent = ar(target); return; }
    let start = null;
    const tick = t => { if(start===null) start=t; const p=Math.min(1,(t-start)/1600); el.textContent = ar(Math.round(target*(1-Math.pow(1-p,3)))); if(p<1) raf=requestAnimationFrame(tick); };
    raf = requestAnimationFrame(tick);
  });
}
function openCircle(btn){
  if (current) return;
  timers.forEach(clearTimeout); timers = [];
  const key = btn.dataset.key, set = sets[key];
  current = key; origin = btn;
  const src = btn.querySelector('.sphere');
  halves.forEach(h => { h.className = 'half ' + (h.classList.contains('l')?'l':'r') + ' sphere ' + set.cls; h.innerHTML = src.innerHTML; });
  halves[0].className = 'half l sphere ' + set.cls; halves[1].className = 'half r sphere ' + set.cls;
  document.getElementById('fx-tag').textContent = set.tag;
  document.getElementById('fx-h').textContent = set.title;
  cards.innerHTML = set.cards();
  fly.className = 'fly'; fly.style.display = '';
  place(btn.getBoundingClientRect());
  fx.hidden = false; fx.scrollTop = 0;
  document.body.classList.add('lock'); setBackdropInert(true);
  btn.style.visibility = 'hidden';
  void fx.offsetWidth;
  requestAnimationFrame(() => {
    fx.classList.add('on');
    const s = Math.min(innerWidth*.62, innerHeight*.62, 440);
    place({ left:(innerWidth-s)/2, top:(innerHeight-s)/2, width:s, height:s });
    fly.classList.add('spin');
  });
  later(() => {
    fly.classList.add('split');
    fx.classList.add('open');
    countUp(cards);
    cards.querySelectorAll('[data-3d]').forEach(box => { const v = mountViewer(box, box.dataset['3d']); if (v) viewers.push(v); });
    document.getElementById('fx-close').focus({preventScroll:true});
  }, 1250);
  later(() => fly.classList.add('gone'), 1700);
  later(() => { fly.style.display = 'none'; }, 2300);
}
function closeCircle(){
  if (!current) return;
  timers.forEach(clearTimeout); timers = [];
  fx.classList.remove('open');
  fly.style.display = ''; fly.className = 'fly split';
  void fly.offsetWidth;
  later(() => { fly.classList.remove('split'); }, 300);
  later(() => { place(origin.getBoundingClientRect()); fx.classList.remove('on'); }, 950);
  later(() => {
    viewers.forEach(v => v.stop()); viewers = [];
    fx.hidden = true; cards.innerHTML = '';
    document.body.classList.remove('lock'); setBackdropInert(false);
    origin.style.visibility = ''; origin.focus({preventScroll:true});
    current = null;
  }, 1800);
}
document.querySelectorAll('.orb').forEach(b => b.addEventListener('click', () => openCircle(b)));
document.getElementById('fx-close').addEventListener('click', closeCircle);


/* project + sponsor popup */
const modal = document.getElementById('modal');
let lastFocus = null;
function openModal(key){
  const kick = document.getElementById('m-kick'), title = document.getElementById('m-title'), place = document.getElementById('m-place'), body = document.getElementById('m-body');
  if (key === 'sponsor') {
    kick.textContent = 'كفالة الأيتام'; title.textContent = 'اكفل يتيم'; place.textContent = 'من قائمة الانتظار';
    body.innerHTML = `<p style="margin:0">كفالتك الشهرية بتأمّن لطفل من قائمة الانتظار احتياجاتو الأساسية، ومنبعتلك تقارير دورية عن حالتو.</p>
<div class="mini"><div><b>—</b><span>قيمة الكفالة الشهرية</span></div><div><b>٥٠٠</b><span>هدف الحملة</span></div><div><b>—</b><span>على قائمة الانتظار</span></div></div>
<button class="btn" data-go-contact>عبّي طلب الكفالة</button>`;
  } else {
    const p = projects[key];
    kick.textContent = 'أعمال الترميم'; title.textContent = p.title; place.textContent = p.place;
    body.innerHTML = `<div class="ba"><div>صورة قبل الترميم</div><div>صورة بعد الترميم</div></div>
<p style="margin:0;color:var(--muted)">${esc(p.desc)}</p>
<div class="mini"><div><b>—</b><span>التكلفة</span></div><div><b>—</b><span>مدة العمل</span></div><div><b>—</b><span>المستفيدين</span></div></div>
<div><h3 style="font-size:20px;margin-bottom:8px">الأعمال المنفّذة</h3><ul style="margin:0;padding-inline-start:20px">${p.works.map(w=>`<li>${esc(w)}</li>`).join('')}</ul></div>
<div><h3 style="font-size:20px;margin-bottom:12px">مراحل المشروع</h3><div class="stages">${stages.map(s=>`<div><i></i>${esc(s)}</div>`).join('')}</div></div>`;
  }
  lastFocus = document.activeElement;
  modal.hidden = false;
  document.body.classList.add('lock'); setBackdropInert(true);
  fx.setAttribute('inert','');
  modal.querySelector('.x').focus();
}
function closeModal(){
  modal.hidden = true; fx.removeAttribute('inert');
  if (!current) { document.body.classList.remove('lock'); setBackdropInert(false); }
  if (lastFocus) lastFocus.focus({preventScroll:true});
}
document.addEventListener('click', e => {
  const o = e.target.closest('[data-open]'); if (o) { openModal(o.dataset.open); return; }
  if (e.target.closest('[data-go-contact]')) { closeModal(); if (current) closeCircle(); setTimeout(() => go('contact'), current ? 1850 : 0); return; }
  if (e.target.closest('[data-close]') && !modal.hidden) closeModal();
});
document.addEventListener('keydown', e => {
  if (e.key === 'Tab') {
    if (!modal.hidden) trapTab(e, modal); else if (current && fx.classList.contains('open')) trapTab(e, fx);
    return;
  }
  if (e.key !== 'Escape') return;
  if (!modal.hidden) closeModal();
  else if (current) closeCircle();
  else if (top.classList.contains('open')) { top.classList.remove('open'); menu.setAttribute('aria-expanded','false'); menu.focus(); }
});


/* header + two tabs (الرئيسية / تبرع), smooth links, active section, mobile menu */
const top = document.getElementById('top'), menu = document.getElementById('menu');
const navLinks = [...document.querySelectorAll('.nav a')];
const views = { home: document.getElementById('view-home'), donate: document.getElementById('view-donate') };
const homeSecs = ['home','about','work','social','contact'].map(id => document.getElementById(id));
let curView = 'home';
function showView(name) {
  if (name === curView) return false;
  curView = name;
  Object.entries(views).forEach(([k, el]) => { el.hidden = k !== name; });
  document.body.dataset.view = name;
  return true;
}
function go(id) {
  const switched = showView(id === 'donate' ? 'donate' : 'home');
  const behavior = switched || reduce ? 'auto' : 'smooth';
  const t = document.getElementById(id);
  const y = (id === 'donate' || id === 'home' || !t) ? 0 : t.getBoundingClientRect().top + scrollY - top.offsetHeight + 1;
  scrollTo({ top: Math.max(0, y), behavior });
  top.classList.remove('open'); menu.setAttribute('aria-expanded','false');
  if (location.hash !== '#' + id) history.replaceState(null, '', '#' + id);
  markActive();
}
document.querySelectorAll('a[href^="#"]').forEach(a => a.addEventListener('click', e => {
  const id = a.getAttribute('href').slice(1);
  if (id === 'main' || !document.getElementById(id)) return;
  e.preventDefault(); go(id);
}));
document.addEventListener('click', e => { if (top.classList.contains('open') && !e.target.closest('.top')) { top.classList.remove('open'); menu.setAttribute('aria-expanded','false'); } });
menu.addEventListener('click', () => { const o = top.classList.toggle('open'); menu.setAttribute('aria-expanded', o); });
function setActive(href) {
  navLinks.forEach(a => { const on = a.getAttribute('href') === href; a.classList.toggle('active', on); on ? a.setAttribute('aria-current','true') : a.removeAttribute('aria-current'); });
}
function markActive() {
  if (curView === 'donate') return setActive('#donate');
  const y = scrollY + top.offsetHeight + innerHeight*.3;
  let cur = homeSecs[0];
  homeSecs.forEach(s => { if (s && s.offsetTop <= y) cur = s; });
  if (innerHeight + scrollY >= document.documentElement.scrollHeight - 4) cur = homeSecs[homeSecs.length-1];
  setActive('#' + cur.id);
}
addEventListener('scroll', markActive, { passive:true });
const fromHash = () => { const id = location.hash.slice(1); if (id && id !== 'main' && document.getElementById(id)) go(id); };
addEventListener('hashchange', fromHash);
fromHash(); markActive();

/* contact info: show only what is filled in, as real tap-to-call / mail / chat links */
if (CONFIG.address) document.getElementById('c-address').textContent = CONFIG.address;
const showRow = (id, text, href) => {
  const a = document.getElementById('c-' + id); if (!text) return;
  a.textContent = text; a.href = href; document.getElementById('row-' + id).hidden = false;
};
showRow('phone', CONFIG.phone, 'tel:' + CONFIG.phone.replace(/[^\d+]/g, ''));
showRow('email', CONFIG.email, 'mailto:' + CONFIG.email);

const form = document.getElementById('form'), ok = document.getElementById('ok');
const fName = document.getElementById('f-name'), fPhone = document.getElementById('f-phone');
function setErr(input, msg) {
  const box = document.getElementById('e-' + input.id.slice(2));
  box.hidden = !msg; box.textContent = msg || '';
  input.toggleAttribute('aria-invalid', !!msg); if (msg) input.setAttribute('aria-invalid','true');
}
[fName, fPhone].forEach(i => i.addEventListener('input', () => setErr(i, '')));
const say = (msg, bad) => { ok.hidden = false; ok.classList.toggle('bad', !!bad); ok.textContent = msg; };

form.addEventListener('submit', e => {
  e.preventDefault();
  const name = fName.value.trim(), phone = fPhone.value.trim();
  setErr(fName, name ? '' : 'اكتب اسمك لو سمحت.');
  const phoneBad = phone && phone.replace(/[^\d]/g, '').length < 7;
  setErr(fPhone, phoneBad ? 'الرقم قصير، تأكد منو.' : '');
  if (!name) { ok.hidden = true; fName.focus(); return; }
  if (phoneBad) { ok.hidden = true; fPhone.focus(); return; }

  const msg = document.getElementById('f-msg').value.trim();
  const text = 'السلام عليكم، أنا ' + name +
    '\nبدّي: ' + document.getElementById('f-type').value +
    (phone ? '\nرقمي: ' + phone : '') +
    (msg ? '\n' + msg : '');
  if (CONFIG.whatsapp) {
    window.open('https://wa.me/' + CONFIG.whatsapp + '?text=' + encodeURIComponent(text), '_blank', 'noopener');
    say('شكراً ' + name + '! انفتح واتساب برسالتك، بس اضغط إرسال.');
  } else if (CONFIG.email) {
    location.href = 'mailto:' + CONFIG.email + '?subject=' + encodeURIComponent('رسالة من موقع بسمة أمل') + '&body=' + encodeURIComponent(text);
    say('شكراً ' + name + '! انفتح البريد برسالتك، بس اضغط إرسال.');
  } else {
    /* nothing is sent anywhere: say so honestly instead of pretending it worked */
    say('عذراً، الإرسال من الموقع مو شغّال لسّا، وما انبعتت رسالتك. تواصل معنا مباشرة عبر مكتب المؤسسة بدمشق.', true);
    console.warn('CONFIG.whatsapp / CONFIG.email فاضيين: الرسالة ما انبعتت لأي مكان.');
  }
});

/* gentle scroll-reveal; content stays visible if JS/IntersectionObserver is unavailable */
if ('IntersectionObserver' in window && !reduce) {
  document.documentElement.classList.add('js');
  const targets = document.querySelectorAll('.about>*,.shead,.bcard,.timeline li,.help>div,.soc,.contact-box,.assure>div');
  targets.forEach((el, i) => { el.classList.add('rv'); el.style.setProperty('--d', ((i % 4) * 0.08) + 's'); });
  /* once revealed, drop the helper class so hover transitions on cards are not slowed down */
  const io = new IntersectionObserver(es => es.forEach(en => {
    if (!en.isIntersecting) return;
    const el = en.target; el.classList.add('in'); io.unobserve(el);
    setTimeout(() => el.classList.remove('rv', 'in'), 1000);
  }), { threshold: .12, rootMargin: '0px 0px -6% 0px' });
  targets.forEach(el => io.observe(el));
}
})();
