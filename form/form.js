// Online version of the client form. Answers stay in the visitor's browser until they send them.
(() => {
  const FORM = window.FORM;
  const KEY = 'kerusen-website-form';
  const MESSENGER = 'https://m.me/kerubisen';
  const EMAIL = 'kerbysandsbraaten900@gmail.com';
  const LAST = FORM.length + 1; // 0 = welcome, 1..n = parts, LAST = send
  const $ = (id) => document.getElementById(id);

  let data = {};
  try { data = JSON.parse(localStorage.getItem(KEY)) || {}; } catch { /* a private window may block storage */ }
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(data)); return true; } catch { return false; } };

  /** Small element builder: el('p', { class: 'x' }, 'text', child) */
  const el = (tag, props = {}, ...kids) => {
    const n = document.createElement(tag);
    for (const [k, v] of Object.entries(props)) {
      if (k.startsWith('on')) n.addEventListener(k.slice(2), v);
      else if (v === true) n.setAttribute(k, '');
      else if (v !== false && v != null) n.setAttribute(k, v);
    }
    n.append(...kids.filter((x) => x != null && x !== false));
    return n;
  };
  let uid = 0;

  /** A text answer saved in store[key]. */
  const textBox = (store, key, lines, extra = {}) => {
    const n = lines > 1 ? el('textarea', { rows: Math.min(lines + 1, 6), ...extra }) : el('input', { type: 'text', autocomplete: 'off', ...extra });
    n.value = store[key] || '';
    n.addEventListener('input', () => { store[key] = n.value; save(); });
    return n;
  };

  const question = (x, store) => {
    const id = `f${++uid}`;
    const star = x.must && el('em', { 'aria-label': 'needed' }, '\u00a0*');
    const help = [x.help, x.max ? '' : x.opts && (x.one ? 'Choose one.' : !/tick/i.test(x.help) && 'Choose all that fit.')].filter(Boolean).join(x.help && !/[.?!]$/.test(x.help) ? '. ' : ' ');
    const helpEl = help && el('span', { class: 'help', id: `${id}h` }, help);
    if (!x.opts) {
      return el('div', { class: 'q' }, el('label', { class: 'lab', for: id }, x.q, star), helpEl, textBox(store, x.q, x.lines, { id, 'aria-describedby': help ? `${id}h` : null }));
    }
    const a = (store[x.q] ??= { on: [], other: '' });
    const boxes = x.opts.map((o) => {
      const b = el('input', { type: 'checkbox', class: x.one ? 'one' : '' });
      b.checked = a.on.includes(o);
      b.addEventListener('change', () => {
        if (x.one && b.checked) boxes.forEach((other) => other !== b && (other.checked = false));
        a.on = x.opts.filter((_, i) => boxes[i].checked);
        limit();
        save();
      });
      return b;
    });
    const limit = () => x.max && boxes.forEach((b) => (b.disabled = !b.checked && a.on.length >= x.max));
    limit();
    return el('fieldset', { 'aria-describedby': help ? `${id}h` : null },
      el('legend', { class: 'lab' }, x.q, star), helpEl,
      el('div', { class: 'opts' }, ...x.opts.map((o, i) => el('label', {}, boxes[i], o))),
      x.other && textBox(a, 'other', 1, { placeholder: 'Other', 'aria-label': `${x.q}: other` }));
  };

  /** Jobs, schools, works: as many as the person needs. */
  const list = (key, name, fields) => {
    const rows = (data[key] ??= [{}]);
    const wrap = el('div');
    const draw = (focus) => {
      wrap.replaceChildren(
        ...rows.map((row, i) => el('div', { class: 'item' },
          el('header', {}, `${name} ${i + 1}`, rows.length > 1 && el('button', {
            type: 'button', class: 'link', 'aria-label': `Remove ${name} ${i + 1}`,
            onclick: () => { if (!Object.values(row).some(Boolean) || confirm(`Remove ${name.toLowerCase()} ${i + 1} and its answers?`)) { rows.splice(i, 1); save(); draw(); } },
          }, 'Remove')),
          ...fields.map((f) => question(f, row)))),
        el('button', { type: 'button', class: 'btn soft add', onclick: () => { rows.push({}); save(); draw(true); } }, `Add another ${name.toLowerCase()}`));
      if (focus) wrap.querySelector('.item:last-of-type input')?.focus();
    };
    draw();
    return wrap;
  };

  const LONG = /gets|did|said about/i;
  const NAMES = { School: 'School', Service: 'Service', Name: 'Person', Title: 'Work' };
  const gridName = (part, heads) => (heads.includes('Given by') ? 'Award or training' : NAMES[heads[0]] || 'Entry');
  const gridFields = (heads) => heads.map((h) => ({ q: h, help: '', lines: LONG.test(h) ? 2 : 1 }));
  const listKey = (part, name) => `${part.title} / ${name}`;

  const partView = (part, n) => el('section', { class: 'card' },
    el('span', { class: 'no', 'aria-hidden': 'true' }, String(n)),
    el('h1', { tabindex: '-1' }, part.title),
    part.note && el('p', { class: 'note' }, part.note),
    ...part.items.map((x) => {
      if (x.t === 'sub') return el('h2', {}, x.text);
      if (x.t === 'repeat') return list(listKey(part, x.name), x.name, x.qs);
      if (x.t === 'grid') { const name = gridName(part, x.heads); return list(listKey(part, name), name, gridFields(x.heads)); }
      return question(x, (data[part.title] ??= {}));
    }));

  const welcome = () => el('section', { class: 'card' },
    el('h1', { tabindex: '-1' }, 'Website Form'),
    el('p', { class: 'note' }, 'Your answers here become your website. The more you write, the closer the first version will be to what you want.'),
    el('ul', { class: 'how' }, ...[
      ['Questions with a red ', el('em', { style: 'color:var(--red);font-style:normal;font-weight:800' }, '*'), ' are needed before I can start. Skip anything else that does not fit you.'],
      ['Simple words are fine. Taglish is okay. I will polish the writing.'],
      ['Not sure? Write “ikaw na bahala” and I will suggest something.'],
      ['Never write passwords, ID numbers, or bank details here.'],
      ['Your answers are saved on this phone or computer only. You can close this and come back. I only see them after you send them to me at the end.'],
    ].map((t) => el('li', {}, ...t))));

  const val = (x, a) => (x.opts ? [...(a?.on || []), a?.other?.trim()].filter(Boolean).join(', ') : (a || '').trim());

  const answers = () => {
    const out = [];
    FORM.forEach((part, i) => {
      const lines = [];
      part.items.forEach((x) => {
        if (x.t === 'q') { const v = val(x, data[part.title]?.[x.q]); if (v) lines.push(`${x.q}: ${v}`); }
        if (x.t === 'repeat' || x.t === 'grid') {
          const name = x.name || gridName(part, x.heads);
          (data[listKey(part, name)] || []).map((row) => (x.qs || gridFields(x.heads)).map((f) => [f.q, val(f, row[f.q])]).filter((p) => p[1])).filter((r) => r.length)
            .forEach((r, k) => lines.push(`${name} ${k + 1}\n${r.map(([q, v]) => `  ${q}: ${v}`).join('\n')}`));
        }
      });
      if (lines.length) out.push(`${i + 1}. ${part.title.toUpperCase()}\n${lines.join('\n')}`);
    });
    const who = data['About you']?.['Full name']?.trim();
    return out.length ? `WEBSITE FORM${who ? `: ${who}` : ''}\n${new Date().toLocaleDateString('en-PH', { year: 'numeric', month: 'long', day: 'numeric' })}\n\n${out.join('\n\n')}` : '';
  };

  const copy = async (box) => {
    try { await navigator.clipboard.writeText(box.value); return true; } catch { /* older and in-app browsers */ }
    box.focus(); box.select(); box.setSelectionRange(0, box.value.length);
    try { return document.execCommand('copy'); } catch { return false; }
  };

  const send = () => {
    const text = answers();
    const missing = FORM.flatMap((part, i) => part.items.filter((x) => x.must && !val(x, data[part.title]?.[x.q])).map((x) => [x.q, i + 1]));
    const box = el('textarea', { id: 'out', readonly: true, rows: 10, 'aria-label': 'Your answers' });
    box.value = text;
    const ok = el('p', { class: 'ok', role: 'status' });
    const doCopy = async () => { ok.textContent = (await copy(box)) ? 'Copied. Now do step 2.' : 'Could not copy by itself. Press and hold the answers below, choose Select all, then Copy.'; };
    const who = data['About you']?.['Full name']?.trim() || 'client';
    const download = () => {
      const url = URL.createObjectURL(new Blob(['\ufeff' + text.replace(/\n/g, '\r\n')], { type: 'text/plain;charset=utf-8' }));
      el('a', { href: url, download: `Website form - ${who.replace(/[\\/:*?"<>|]/g, '')}.txt` }).click();
      setTimeout(() => URL.revokeObjectURL(url), 5000);
    };
    // long emails are cut by some apps, so those are pasted instead
    const body = encodeURIComponent(text);
    const mail = `mailto:${EMAIL}?subject=${encodeURIComponent(`Website form: ${who}`)}&body=${body.length < 1800 ? body : encodeURIComponent('Paste your answers here.')}`;
    return el('section', { class: 'card' },
      el('h1', { tabindex: '-1' }, 'Send it to me'),
      !text && el('p', { class: 'note' }, 'You have no answers yet. Go back and fill up at least the questions with a red *.'),
      text && missing.length > 0 && el('details', { class: 'missing' },
        el('summary', {}, `${missing.length} needed ${missing.length === 1 ? 'question is' : 'questions are'} still empty.`),
        el('p', {}, 'You can still send it, and we can talk about these after.'),
        el('ul', {}, ...missing.map(([q, i]) => el('li', {}, el('button', { type: 'button', class: 'link', onclick: () => go(i) }, q))))),
      text && el('ol', { class: 'steps' },
        el('li', {}, el('b', {}, '1. Copy your answers'), el('button', { type: 'button', class: 'btn', onclick: doCopy }, 'Copy my answers'), ok),
        el('li', {}, el('b', {}, '2. Paste them in our chat'), el('span', { class: 'help' }, 'Press and hold the message box, choose Paste, then send.'),
          el('div', { class: 'more' }, el('a', { class: 'btn dark', href: MESSENGER, target: '_blank', rel: 'noopener' }, 'Open Messenger'), el('a', { class: 'btn soft', href: mail, onclick: () => copy(box) }, 'Use email instead')))),
      text && el('h2', {}, 'Your answers'), text && box,
      text && el('div', { class: 'more' },
        el('button', { type: 'button', class: 'btn soft', onclick: download }, 'Save a copy'),
        el('button', { type: 'button', class: 'link', onclick: () => { if (confirm('Erase all your answers on this device? This cannot be undone.')) { data = {}; save(); go(0); } } }, 'Erase all answers')));
  };

  const at = () => Math.min(LAST, Math.max(0, parseInt(location.hash.slice(1), 10) || 0));
  const go = (i) => { if (i === at()) show(); else location.hash = i; };
  let first = true;
  const show = () => {
    const i = at();
    $('main').replaceChildren(i === 0 ? welcome() : i === LAST ? send() : partView(FORM[i - 1], i));
    $('where').textContent = i === 0 ? `${FORM.length} short parts` : i === LAST ? 'Last step' : `Part ${i} of ${FORM.length}`;
    $('fill').style.width = `${(i / LAST) * 100}%`;
    $('back').style.visibility = i ? 'visible' : 'hidden';
    $('next').style.display = i === LAST ? 'none' : '';
    $('next').textContent = i === 0 ? (Object.keys(data).length ? 'Continue' : 'Start') : i === FORM.length ? 'Review and send' : 'Next';
    window.scrollTo(0, 0);
    if (!first) $('main').querySelector('h1').focus({ preventScroll: true });
    first = false;
  };
  $('back').onclick = () => go(at() - 1);
  $('next').onclick = () => go(at() + 1);
  window.addEventListener('hashchange', show);
  show();
})();
