// One module for every component's interactive script. Each block keeps its own scope.
import { validateName, validatePhone, validateEmail, validateDate, localToday } from '../lib/appointment';
import { whatsappUrl, APPOINTMENT_EVENT, type AppointmentPrefill, prefillAppointment } from '../lib/enquiry';
import { syncWishlistUI, toggleWishlist, WISHLIST_EVENT, readWishlist, removeWishlist } from '../lib/wishlist';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { lockScroll, unlockScroll } from '../lib/dom';

// ---- Appointment
{
const form = document.getElementById('appointment-form') as HTMLFormElement;
  const status = document.getElementById('appt-status')!;
  const submit = form.querySelector<HTMLButtonElement>('button[type="submit"]')!;
  const dateInput = document.getElementById('appt-date') as HTMLInputElement;
  const nameInput = document.getElementById('appt-name') as HTMLInputElement;
  const phoneInput = document.getElementById('appt-phone') as HTMLInputElement;
  const emailInput = document.getElementById('appt-email') as HTMLInputElement;
  const consentInput = form.elements.namedItem('consent') as HTMLInputElement;
  dateInput.min = localToday();

  // Show or clear one field's error. The message text comes from data attributes set from site.ts.
  function mark(input: HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement, errorId: string, text: string | null) {
    const el = document.getElementById(errorId)!;
    if (text) {
      el.textContent = text;
      el.classList.remove('hidden');
      input.setAttribute('aria-invalid', 'true');
    } else {
      el.textContent = '';
      el.classList.add('hidden');
      input.removeAttribute('aria-invalid');
    }
  }

  const d = form.dataset as Record<string, string>;
  function checkName() { const ok = validateName(nameInput.value); mark(nameInput, 'appt-name-err', ok ? null : d.errName); return ok; }
  function checkPhone() { const ok = validatePhone(phoneInput.value); mark(phoneInput, 'appt-phone-err', ok ? null : d.errPhone); return ok; }
  function checkEmail() { const ok = validateEmail(emailInput.value); mark(emailInput, 'appt-email-err', ok ? null : d.errEmail); return ok; }
  function checkDate() {
    const code = validateDate(dateInput.value, localToday());
    const text = code === '' ? null : code === 'required' ? d.errDateRequired : d.errDateRule;
    mark(dateInput, 'appt-date-err', text);
    return code === '';
  }
  function checkConsent() { const ok = consentInput.checked; mark(consentInput, 'appt-consent-err', ok ? null : d.errConsent); return ok; }

  nameInput.addEventListener('blur', checkName);
  phoneInput.addEventListener('blur', checkPhone);
  emailInput.addEventListener('blur', checkEmail);
  dateInput.addEventListener('change', checkDate);

  // The bridal CTA and "book a visit" from a piece pre-fill the form.
  window.addEventListener(APPOINTMENT_EVENT, (e) => {
    const detail = (e as CustomEvent<AppointmentPrefill>).detail ?? {};
    if (detail.occasion) {
      const sel = document.getElementById('appt-occasion') as HTMLSelectElement;
      if (Array.from(sel.options).some((o) => o.value === detail.occasion)) sel.value = detail.occasion;
    }
    if (detail.note) {
      const ta = document.getElementById('appt-message') as HTMLTextAreaElement;
      if (!ta.value.trim()) ta.value = detail.note;
    }
  });

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    status.textContent = '';
    // Run every check so all errors show at once, then focus the first invalid field.
    const results = [checkName(), checkPhone(), checkEmail(), checkDate(), checkConsent()];
    const firstBad = form.querySelector<HTMLElement>('[aria-invalid="true"]');
    if (results.includes(false)) { firstBad?.focus(); return; }

    const fd = new FormData(form);
    const payload = {
      name: String(fd.get('name') ?? '').trim(),
      phone: '+91 ' + String(fd.get('phone') ?? '').replace(/\s+/g, ''),
      email: String(fd.get('email') ?? '').trim(),
      date: String(fd.get('date') ?? ''),
      time: String(fd.get('time') ?? ''),
      occasion: String(fd.get('occasion') ?? ''),
      budget: String(fd.get('budget') ?? ''),
      message: String(fd.get('message') ?? '').trim(),
      source: 'aurum-website',
    };
    const summary = [
      'Appointment request',
      'Name: ' + payload.name,
      'Phone: ' + payload.phone,
      payload.email && 'Email: ' + payload.email,
      'Date: ' + payload.date,
      payload.time && 'Time: ' + payload.time,
      'Occasion: ' + payload.occasion,
      'Budget: ' + payload.budget,
      payload.message && 'Message: ' + payload.message,
    ].filter(Boolean).join('\n');

    submit.disabled = true;
    submit.textContent = d.sending;
    try {
      if (d.endpoint) {
        const res = await fetch(d.endpoint, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(payload) });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        status.textContent = d.success;
        form.reset();
        dateInput.min = localToday();
      } else if (d.waNumber) {
        window.open(whatsappUrl(d.waNumber, summary), '_blank', 'noopener');
        status.textContent = d.whatsapp;
      } else {
        // No endpoint and no WhatsApp number yet: nothing is sent.
        status.textContent = d.pending;
      }
    } catch {
      status.textContent = d.error;
    } finally {
      submit.disabled = false;
      submit.textContent = d.submit;
    }
  });
}

// ---- Bridal
{
document.querySelector<HTMLAnchorElement>('[data-bridal-cta]')?.addEventListener('click', (e) => {
    prefillAppointment({ occasion: (e.currentTarget as HTMLElement).dataset.occasion });
  });
}

// ---- CareGuide
{
const tabs = Array.from(document.querySelectorAll<HTMLButtonElement>('[role="tab"]'));

  function select(i: number, focus = false) {
    tabs.forEach((t, k) => {
      const on = k === i;
      t.setAttribute('aria-selected', String(on));
      t.tabIndex = on ? 0 : -1;
      const panel = document.getElementById(t.getAttribute('aria-controls')!);
      if (panel) panel.hidden = !on;
    });
    if (focus) tabs[i].focus();
  }

  tabs.forEach((t, i) => {
    t.addEventListener('click', () => select(i));
    t.addEventListener('keydown', (e) => {
      const last = tabs.length - 1;
      const next = { ArrowRight: (i + 1) % tabs.length, ArrowLeft: (i - 1 + tabs.length) % tabs.length, Home: 0, End: last }[e.key];
      if (next === undefined) return;
      e.preventDefault();
      select(next, true);
    });
  });
}

// ---- Collections
{
const chips = Array.from(document.querySelectorAll<HTMLButtonElement>('[data-filter]'));
  const items = Array.from(document.querySelectorAll<HTMLElement>('#grid > li'));
  const count = document.getElementById('result-count')!;
  const empty = document.getElementById('empty')!;

  function apply(value: string) {
    chips.forEach((c) => c.setAttribute('aria-pressed', String(c.dataset.filter === value)));
    let shown = 0;
    items.forEach((li) => {
      const show = value === 'all' || li.dataset.category === value;
      li.classList.toggle('is-out', !show);
      if (show) shown++;
    });
    count.textContent = count.dataset.template!.replace('{n}', String(shown)).replace('{total}', String(items.length));
    empty.hidden = shown !== 0;
  }

  chips.forEach((c) => c.addEventListener('click', () => apply(c.dataset.filter!)));
  document.querySelector('[data-reset]')?.addEventListener('click', () => apply('all'));

  // Hearts (grid and QuickView). One delegated handler covers both, including cloned content.
  document.addEventListener('click', (e) => {
    const heart = (e.target as HTMLElement).closest<HTMLElement>('[data-wish]');
    if (heart) toggleWishlist(heart.dataset.wish!);
  });

  window.addEventListener(WISHLIST_EVENT, syncWishlistUI);
  syncWishlistUI();
}

// ---- Craft
{
gsap.registerPlugin(ScrollTrigger);
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const wide = window.matchMedia('(min-width: 768px)').matches;
  const bar = document.getElementById('craft-progress');
  const list = document.querySelector<HTMLElement>('#craft ol');
  if (!reduce && wide && bar && list) {
    gsap.fromTo(bar, { scaleY: 0 }, { scaleY: 1, ease: 'none', scrollTrigger: { trigger: list, start: 'top 60%', end: 'bottom 70%', scrub: true } });
  }
}

// ---- Faq
{
const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  document.querySelectorAll<HTMLDetailsElement>('.faq-item').forEach((item) => {
    const summary = item.querySelector('summary')!;
    const body = item.querySelector<HTMLElement>('.faq-body')!;
    summary.addEventListener('click', (e) => {
      if (reduce) return; // native toggle
      e.preventDefault();
      if (item.open) {
        gsap.to(body, { height: 0, opacity: 0, duration: 0.5, ease: 'expo.out', onComplete: () => { item.open = false; gsap.set(body, { clearProps: 'all' }); } });
      } else {
        item.open = true;
        gsap.fromTo(body, { height: 0, opacity: 0 }, { height: 'auto', opacity: 1, duration: 0.7, ease: 'expo.out' });
      }
    });
  });
}

// ---- Nav
{
const header = document.getElementById('top')!;
  const nav = header.querySelector('nav')!;
  const onScroll = () => { nav.style.transform = window.scrollY > 80 ? 'scale(0.96)' : ''; };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  const dialog = document.getElementById('menu') as HTMLDialogElement;
  const openBtn = document.getElementById('menu-open') as HTMLButtonElement;
  openBtn.addEventListener('click', () => {
    dialog.showModal();
    openBtn.setAttribute('aria-expanded', 'true');
    dialog.querySelector<HTMLAnchorElement>('.menu-link')?.focus();
  });
  document.getElementById('menu-close')!.addEventListener('click', () => dialog.close());
  dialog.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => dialog.close()));
  dialog.addEventListener('click', (e) => { if (e.target === dialog) dialog.close(); });
  dialog.addEventListener('close', () => openBtn.setAttribute('aria-expanded', 'false'));
}

// Without a WhatsApp number, enquiry links close the dialog and go to the appointment form.
function goToAppointment(dialog: HTMLDialogElement) {
  dialog.addEventListener('close', () => document.getElementById('appointment')?.scrollIntoView({ block: 'start' }), { once: true });
  dialog.close();
}

// ---- QuickView
{
const dialog = document.getElementById('quickview') as HTMLDialogElement;
  const body = document.getElementById('qv-body')!;
  let trigger: HTMLElement | null = null;

  body.addEventListener('click', (e) => {
    if (dialog.dataset.waNumber || !(e.target as HTMLElement).closest('[data-wa]')) return;
    e.preventDefault();
    goToAppointment(dialog);
  });

  function wireCarousel(root: HTMLElement) {
    const slides = Array.from(root.querySelectorAll<HTMLElement>('[data-slide]'));
    const counter = root.querySelector('[data-index]');
    let i = 0;
    const show = (n: number) => {
      i = (n + slides.length) % slides.length;
      slides.forEach((s, k) => (s.hidden = k !== i));
      if (counter) counter.textContent = String(i + 1);
    };
    root.querySelector('[data-prev]')?.addEventListener('click', () => show(i - 1));
    root.querySelector('[data-next]')?.addEventListener('click', () => show(i + 1));
  }

  function open(slug: string, from: HTMLElement) {
    const tpl = document.querySelector<HTMLTemplateElement>(`template[data-qv="${slug}"]`);
    if (!tpl) return;
    trigger = from;
    body.replaceChildren(tpl.content.cloneNode(true));

    const name = body.querySelector('#qv-title')?.textContent ?? '';
    const wa = body.querySelector<HTMLAnchorElement>('[data-wa]');
    if (wa && dialog.dataset.waNumber) wa.href = whatsappUrl(dialog.dataset.waNumber, `${dialog.dataset.waText} I'm interested in ${name}.`);

    const carousel = body.querySelector<HTMLElement>('[data-carousel]');
    if (carousel && carousel.querySelectorAll('[data-slide]').length > 1) wireCarousel(carousel);

    body.querySelector<HTMLElement>('[data-book]')?.addEventListener('click', () => {
      prefillAppointment({ note: `I would like to see ${name} in person.` });
      dialog.close();
      document.getElementById('appointment')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });

    syncWishlistUI();
    lockScroll();
    dialog.showModal();
  }

  document.addEventListener('click', (e) => {
    const target = e.target as HTMLElement;
    const opener = target.closest<HTMLElement>('[data-open]');
    if (opener) return open(opener.dataset.open!, opener);
    if (target.closest('[data-close]')) dialog.close();
    if (target === dialog) dialog.close(); // click on the backdrop
  });

  dialog.addEventListener('close', () => {
    unlockScroll();
    trigger?.focus({ preventScroll: true });
    trigger = null;
  });
}

// ---- Testimonials
{
const region = document.getElementById('quotes')!;
  const slides = Array.from(region.querySelectorAll<HTMLElement>('[data-slide]'));
  const counter = document.getElementById('quote-index')!;
  const pauseBtn = document.querySelector<HTMLButtonElement>('[data-pause]')!;
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let index = 0;
  let timer: number | undefined;
  let manual = reduce; // reduced motion starts paused
  let hovering = false;
  let focused = false;

  function show(n: number) {
    index = (n + slides.length) % slides.length;
    slides.forEach((s, k) => (s.hidden = k !== index));
    counter.textContent = String(index + 1);
  }

  function running() { return !manual && !hovering && !focused; }
  function sync() {
    window.clearInterval(timer);
    if (running()) timer = window.setInterval(() => show(index + 1), 7000);
  }

  const labelPause = pauseBtn.dataset.labelPause!;
  const labelPlay = pauseBtn.dataset.labelPlay!;
  pauseBtn.textContent = reduce ? labelPlay : labelPause;
  pauseBtn.addEventListener('click', () => {
    manual = !manual;
    pauseBtn.setAttribute('aria-pressed', String(manual));
    pauseBtn.textContent = manual ? labelPlay : labelPause;
    sync();
  });
  document.querySelector('[data-prev]')!.addEventListener('click', () => { show(index - 1); sync(); });
  document.querySelector('[data-next]')!.addEventListener('click', () => { show(index + 1); sync(); });
  region.addEventListener('mouseenter', () => { hovering = true; sync(); });
  region.addEventListener('mouseleave', () => { hovering = false; sync(); });
  region.addEventListener('focusin', () => { focused = true; sync(); });
  region.addEventListener('focusout', () => { focused = false; sync(); });
  sync();
}

// ---- TrustMarquee
{
const root = document.querySelector<HTMLElement>('[data-marquee]')!;
  const btn = document.querySelector<HTMLButtonElement>('[data-marquee-pause]')!;
  btn.addEventListener('click', () => {
    const paused = btn.getAttribute('aria-pressed') !== 'true';
    root.classList.toggle('is-paused', paused);
    btn.setAttribute('aria-pressed', String(paused));
  });
}

// ---- WishlistDrawer
{
const dialog = document.getElementById('wishlist') as HTMLDialogElement;
  const list = document.getElementById('wish-list')!;
  const empty = document.getElementById('wish-empty')!;
  const send = document.getElementById('wish-send') as HTMLAnchorElement;
  const pieces = JSON.parse(document.getElementById('wish-data')!.textContent!) as { slug: string; name: string; metal: string }[];
  const opener = document.getElementById('wishlist-open') as HTMLButtonElement;

  function render() {
    const saved = readWishlist().map((slug) => pieces.find((p) => p.slug === slug)).filter((p): p is typeof pieces[number] => !!p);
    list.replaceChildren(...saved.map((p) => {
      const li = document.createElement('li');
      li.className = 'flex items-center justify-between gap-4 py-4';
      const info = document.createElement('div');
      const name = document.createElement('p');
      name.className = 'font-display text-xl';
      name.textContent = p.name;
      const metal = document.createElement('p');
      metal.className = 'text-sm text-muted';
      metal.textContent = p.metal;
      info.append(name, metal);
      const remove = document.createElement('button');
      remove.type = 'button';
      remove.dataset.remove = p.slug;
      remove.className = 'min-h-11 rounded-full border border-espresso/15 px-4 text-sm hover:border-espresso';
      remove.textContent = 'Remove';
      remove.setAttribute('aria-label', `Remove ${p.name}`);
      li.append(info, remove);
      return li;
    }));
    empty.hidden = saved.length > 0;
    list.hidden = saved.length === 0;
    send.hidden = saved.length === 0;
    const body = saved.map((p) => `- ${p.name}`).join('\n');
    if (dialog.dataset.waNumber) send.href = whatsappUrl(dialog.dataset.waNumber, `${dialog.dataset.intro}\n${body}`);
  }

  list.addEventListener('click', (e) => {
    const slug = (e.target as HTMLElement).closest<HTMLElement>('[data-remove]')?.dataset.remove;
    if (slug) removeWishlist(slug);
  });

  opener.addEventListener('click', () => {
    render();
    lockScroll();
    dialog.showModal();
    dialog.querySelector<HTMLElement>('[data-close]')?.focus();
  });
  dialog.querySelector('[data-close]')?.addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', (e) => { if (e.target === dialog) dialog.close(); });
  dialog.addEventListener('close', () => { unlockScroll(); opener.focus({ preventScroll: true }); });
  send.addEventListener('click', (e) => {
    if (dialog.dataset.waNumber) return;
    e.preventDefault();
    goToAppointment(dialog);
  });
  window.addEventListener(WISHLIST_EVENT, () => { if (dialog.open) render(); });
}
