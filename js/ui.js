// Utilidades de interface: DOM, armazenamento local (prefixo aps:), progresso de leitura e rascunhos.

export function h(tag, attrs = {}, ...children) {
  const el = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs || {})) {
    if (v === undefined || v === null || v === false) continue;
    if (k === 'class') el.className = v;
    else if (k === 'html') el.innerHTML = v;
    else if (k === 'style' && typeof v === 'object') Object.assign(el.style, v);
    else if (k.startsWith('on') && typeof v === 'function') el.addEventListener(k.slice(2), v);
    else el.setAttribute(k, v === true ? '' : v);
  }
  for (const c of children.flat(Infinity)) {
    if (c === null || c === undefined || c === false) continue;
    el.append(c instanceof Node ? c : document.createTextNode(String(c)));
  }
  return el;
}

export const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
export const norm = (s) => String(s ?? '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();

const PREFIX = 'aps:';
export const store = {
  get(key, def = null) {
    try {
      const v = localStorage.getItem(PREFIX + key);
      return v === null ? def : JSON.parse(v);
    } catch {
      return def;
    }
  },
  set(key, val) {
    try { localStorage.setItem(PREFIX + key, JSON.stringify(val)); } catch { /* sem storage */ }
  },
  del(key) {
    try { localStorage.removeItem(PREFIX + key); } catch { /* */ }
  },
};

// Progresso de revisão por capítulo (true | false)
export const readProgress = {
  all() { return store.get('read', {}); },
  isDone(modKey) { return Boolean(this.all()[modKey]); },
  toggle(modKey) {
    const d = this.all();
    d[modKey] = !d[modKey];
    store.set('read', d);
    document.dispatchEvent(new CustomEvent('progress'));
    return d[modKey];
  },
};

// Rascunhos de questões discursivas do simulado
export const drafts = {
  get(id) { return store.get('draft:' + id, ''); },
  set(id, txt) {
    if (!txt) store.del('draft:' + id);
    else store.set('draft:' + id, txt);
  },
};

let toastTimer;
export function toast(msg, ms = 2800) {
  const el = document.getElementById('toast');
  if (!el) return;
  el.textContent = msg;
  el.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('show'), ms);
}
