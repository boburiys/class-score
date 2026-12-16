/* Users on one device (v1.27).
   Every teacher keeps their own groups, plans, scores and settings. Only the active teacher's data sits in
   localStorage, so the rest of the app works exactly as before. The others wait in IndexedDB ('nl-users');
   switching saves the current teacher's keys there, loads the other's, and reloads the page.
   Registry: localStorage 'nl.users' = { active, list: [{ id, name, pin? (SHA-256 hex) }] } */
(function () {
  const REG = 'nl.users';
  const MINE = k => k !== REG && (/^(nextLevel|classScore)/.test(k) || /^nl\./.test(k));
  const COLORS = ['#ff7051', '#3d8fd1', '#2fa866', '#e3a21a', '#8b5cf6', '#ec4899', '#14b8a6', '#64748b'];
  const reg = () => { let r = null; try { r = JSON.parse(localStorage.getItem(REG)); } catch (e) {} return r && r.list && r.list.length ? r : { active: 'main', list: [{ id: 'main', name: '' }] }; };
  const setReg = r => localStorage.setItem(REG, JSON.stringify(r));
  const idb = () => new Promise((ok, no) => { const q = indexedDB.open('nl-users', 1); q.onupgradeneeded = () => q.result.createObjectStore('u'); q.onsuccess = () => ok(q.result); q.onerror = () => no(q.error); });
  const put = (id, v) => idb().then(d => new Promise((ok, no) => { const t = d.transaction('u', 'readwrite'); t.objectStore('u').put(v, id); t.oncomplete = ok; t.onerror = () => no(t.error); }));
  const get = id => idb().then(d => new Promise((ok, no) => { const q = d.transaction('u').objectStore('u').get(id); q.onsuccess = () => ok(q.result); q.onerror = () => no(q.error); }));
  const del = id => idb().then(d => new Promise(ok => { const t = d.transaction('u', 'readwrite'); t.objectStore('u').delete(id); t.oncomplete = ok; }));
  const snapshot = () => { const o = {}; for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); if (MINE(k)) o[k] = localStorage.getItem(k); } return o; };
  const hash = async s => { const b = await crypto.subtle.digest('SHA-256', new TextEncoder().encode('nl-user:' + s)); return [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, '0')).join(''); };

  window.USERS = {
    all: () => reg().list,
    active: () => { const r = reg(); return r.list.find(u => u.id === r.active) || r.list[0]; },
    color: id => COLORS[Math.max(0, reg().list.findIndex(u => u.id === id)) % COLORS.length],
    initial: u => ((u && u.name) || '?').trim().charAt(0).toUpperCase() || '?',
    /** per-user name for the IndexedDB stores (covers, snapshots): the first user keeps the old names */
    dbName: base => { const a = reg().active; return a === 'main' ? base : base + '.' + a; },
    rename(id, name) { const r = reg(); const u = r.list.find(x => x.id === id); if (u) { u.name = name.trim().slice(0, 40); setReg(r); } },
    async setPin(id, pin) { const r = reg(); const u = r.list.find(x => x.id === id); if (!u) return; if (pin) u.pin = await hash(pin); else delete u.pin; setReg(r); },
    async checkPin(id, pin) { const u = reg().list.find(x => x.id === id); return !u || !u.pin || u.pin === await hash(pin); },
    add(name) { const r = reg(); const id = 'u' + Date.now().toString(36); r.list.push({ id, name: name.trim().slice(0, 40) || 'Teacher ' + (r.list.length + 1) }); setReg(r); return id; },
    /** save me, load them, reload. A new user starts empty (the app shows its first-run screens). */
    async switchTo(id) {
      const r = reg(); if (id === r.active || !r.list.some(u => u.id === id)) return;
      const mine = snapshot(); await put(r.active, mine);          // 1. save the current teacher first; stop here if that fails
      const theirs = (await get(id)) || {};                         // 2. read the other teacher (nothing yet = new user)
      Object.keys(mine).forEach(k => localStorage.removeItem(k));   // 3. swap
      Object.entries(theirs).forEach(([k, v]) => { try { localStorage.setItem(k, v); } catch (e) {} });
      r.active = id; setReg(r);
      await del(id).catch(() => {});                                // their copy now lives in localStorage
      location.hash = '#/'; location.reload();
    },
    async remove(id) {
      const r = reg(); if (id === r.active) return false;
      r.list = r.list.filter(u => u.id !== id); setReg(r); await del(id).catch(() => {});
      ['nl-covers', 'nl-snap', 'nl-tpl'].forEach(b => { try { indexedDB.deleteDatabase(id === 'main' ? b : b + '.' + id); } catch (e) {} });
      return true;
    },
  };
})();
