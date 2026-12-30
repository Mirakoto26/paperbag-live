/* Peraturan Giliran Mabar. Fungsi tulen sahaja: tiada skrin, tiada chat.
   now  = orang tengah main   {id,name,paid,charged,mvp,bonus}
          mvp = ditanda MVP game ni; bonus = dah guna 1 game tambahan MVP
   q    = orang tunggu        {id,name,paid,t,pin}   ikut susunan sebenar; t = nombor masa join, pin = dinaikkan oleh Bag
   gid  = ID game             {id:{v,mine}}          untuk panel Bag sahaja, tak pernah ditunjuk di skrin
   bank = baki game berbayar orang yang tiada dalam senarai {id:{name,paid}} */
(function (root) {
  const SEATS = 4;      // tempat untuk viewer dalam satu party
  const PAID_SEATS = 2; // paling ramai tempat "potong" bila ada orang free tunggu

  const fresh = () => ({ v: 2, n: 0, open: false, now: [], q: [], bank: {}, gid: {} });

  // Simpanan versi lama: orang berbayar belum disusun di depan.
  function migrate(s) {
    if (s.v === 2) return s;
    s = Object.assign(fresh(), copy(s), { v: 2 });
    s.q.forEach(e => { e.t = ++s.n; });
    s.q = s.q.filter(e => e.paid > 0).concat(s.q.filter(e => !(e.paid > 0)));
    return s;
  }
  // Tempat orang berbayar: selepas orang berbayar lain, atau selepas orang yang Bag naikkan di depan.
  function putPaid(q, list) {
    let i = q.reduce((a, e, k) => e.paid > 0 ? k + 1 : a, 0);
    if (!i) while (i < q.length && q[i].pin) i++;
    return q.slice(0, i).concat(list, q.slice(i));
  }
  function putFree(q, e) {
    const i = q.findIndex(x => !(x.paid > 0) && !x.pin && x.t > e.t);
    return i < 0 ? q.concat(e) : q.slice(0, i).concat(e, q.slice(i));
  }
  const copy = s => JSON.parse(JSON.stringify(s));

  function cleanName(n) {
    n = String(n || '').normalize('NFC')
      .replace(/[\u0000-\u001f\u007f-\u009f\u200b\u200e\u200f\u202a-\u202e\u2060-\u2069\ufeff]/g, '')
      .replace(/(\p{M}{2})\p{M}+/gu, '$1').replace(/\s+/g, ' ').trim();
    return Array.from(n).slice(0, 30).join('');
  }
  const manualId = name => 'm:' + cleanName(name).toLowerCase();

  // ID game: "123456789", "123456789 (1234)", "id: 123456789 1234". Teks tanpa nombor ID jadi kosong.
  function readGid(text) {
    const t = String(text || '');
    const m = t.match(/(?<!\d)(\d{5,12})(?:\s*[(\[]\s*(\d{3,6})\s*[)\]]|\s+(\d{3,6})(?!\d))?(?!\d)/);
    if (m) return m[1] + (m[2] || m[3] ? ' (' + (m[2] || m[3]) + ')' : '');
    const d = /^\D*[\d\s]+$/.test(t) ? t.replace(/\D/g, '') : ''; // "123 456 789"
    return d.length >= 5 && d.length <= 12 ? d : '';
  }
  function joinGid(text) { return readGid(String(text || '').replace(/^\s*!\s*mabar/iu, '')); }
  function isJoin(text) { return /^\s*!\s*mabar(?![\p{L}\p{N}_])/iu.test(String(text || '')); }

  // Nama yang ditaip sendiri oleh Bag (id m:nama) disatukan bila orang tu taip dalam chat.
  function adopt(s, id, name) {
    if (id.startsWith('m:')) return;
    const m = manualId(name);
    for (const e of s.now.concat(s.q)) if (e.id === m && !s.now.concat(s.q).some(x => x.id === id)) e.id = id;
    if (s.bank[m]) {
      const b = s.bank[id] || { name, paid: 0 };
      b.paid += s.bank[m].paid; s.bank[id] = b; delete s.bank[m];
    }
    if (s.gid[m]) { if (!s.gid[id]) s.gid[id] = s.gid[m]; delete s.gid[m]; }
  }

  function join(s, id, name, force) {
    s = copy(s); name = cleanName(name) || cleanName(id);
    if (!id || !name || (!s.open && !force)) return s;
    adopt(s, id, name);
    if (s.now.concat(s.q).some(e => e.id === id)) return s;
    if (id.startsWith('m:') && s.now.concat(s.q).some(e => manualId(e.name) === id)) return s;
    const paid = s.bank[id] ? s.bank[id].paid : 0;
    delete s.bank[id];
    const e = { id, name, paid, t: ++s.n };
    s.q = paid > 0 ? putPaid(s.q, [e]) : s.q.concat(e);
    return s;
  }

  // Pilih siapa duduk, ikut susunan barisan. seated = orang yang kekal duduk.
  // Orang berbayar terhad PAID_SEATS selagi ada orang free tunggu, kecuali Bag sendiri yang naikkan (pin).
  function pick(waiting, finished, seated) {
    const line = putPaid(waiting, finished.filter(e => e.paid > 0));
    const seats = SEATS - seated.length, party = [], later = [];
    let paid = seated.filter(e => e.charged).length;
    for (const e of line) {
      if (party.length === seats) break;
      if (e.paid > 0 && !e.pin && paid >= PAID_SEATS) { later.push(e); continue; }
      if (e.paid > 0) paid++;
      party.push(e);
    }
    party.push(...later.slice(0, seats - party.length));
    party.push(...finished.filter(e => !(e.paid > 0)).slice(0, seats - party.length)); // tak cukup orang: yang tadi sambung
    return party;
  }

  function seat(s, finished, seated) {
    const party = pick(s.q, finished, seated), ids = new Set(party.map(e => e.id));
    const back = finished.filter(e => e.paid > 0 && !ids.has(e.id));
    s.q = s.q.filter(e => !ids.has(e.id));
    const crowded = s.q.length > 0;  // masih ada yang tak dapat tempat, jadi "potong" memang berguna
    s.q = putPaid(s.q, back.map(({ id, name, paid }) => ({ id, name, paid, t: ++s.n })));
    s.now = seated.concat(party.map(({ id, name, paid, bonus }) => ({ id, name, paid, charged: crowded && paid > 0, ...(bonus && { bonus }) })));
    return s;
  }

  const settle = now => now.map(e => ({ id: e.id, name: e.name, paid: Math.max(0, e.paid - (e.charged ? 1 : 0)), ...(e.bonus && { bonus: true }) }));

  // Habis satu game: MVP kekal duduk untuk 1 game percuma, sekali sahaja. Yang lain keluar.
  function finish(now) {
    const m = now.find(e => e.mvp && !e.bonus), done = settle(now);
    return { stay: done.filter(e => m && e.id === m.id).map(e => ({ ...e, charged: false, bonus: true })),
      out: done.filter(e => !m || e.id !== m.id) };
  }
  // Tanda atau batal MVP. Seorang sahaja satu game.
  function setMvp(s, id) {
    s = copy(s);
    s.now.forEach(e => { if (e.id === id && !e.mvp && !e.bonus) e.mvp = true; else delete e.mvp; });
    return s;
  }

  function next(s) { s = copy(s); const f = finish(s.now); return seat(s, f.out, f.stay); }
  function fill(s) { s = copy(s); return s.now.length < SEATS ? seat(s, [], s.now) : s; }

  // Dipanggil tapi tak ada: turun ke belakang giliran, orang seterusnya naik. Baki berbayar tak ditolak.
  function absent(s, id) {
    s = copy(s);
    const e = s.now.find(x => x.id === id);
    if (!e) return s;
    s.now = s.now.filter(x => x.id !== id);
    if (s.q.length) s = seat(s, [], s.now);
    s.q.push({ id: e.id, name: e.name, paid: e.paid, t: ++s.n });
    return s;
  }

  // Siapa dalam barisan yang akan masuk bila Next ditekan.
  function upcoming(s) {
    const ids = new Set(s.now.map(e => e.id)), f = finish(s.now);
    return pick(s.q, f.out, f.stay).filter(e => !ids.has(e.id));
  }

  // Susunan yang ditunjuk dalam panel: yang akan masuk dulu, kemudian bakinya.
  function order(s) {
    const up = upcoming(s).filter(e => s.q.some(x => x.id === e.id)), ids = new Set(up.map(e => e.id));
    return up.concat(s.q.filter(e => !ids.has(e.id)));
  }
  // Naik (-1) atau turun (1) satu tempat. Yang naik ditanda pin supaya had tempat berbayar tak turunkan dia balik.
  function move(s, id, dir) {
    s = copy(s);
    const q = order(s), i = q.findIndex(e => e.id === id), j = i + dir;
    if (i < 0 || j < 0 || j >= q.length) return s;
    [q[i], q[j]] = [q[j], q[i]];
    q[Math.min(i, j)].pin = true;
    s.q = q;
    return s;
  }

  // ID game. mine = Bag tulis sendiri, jadi chat tak boleh tukar.
  function setGid(s, id, v, mine) {
    s = copy(s); v = readGid(v) || (mine ? cleanName(v) : '');
    if (!mine && (!v || (s.gid[id] && s.gid[id].mine))) return s;
    delete s.gid[id];
    if (v) s.gid[id] = { v, ...(mine && { mine: true }) };
    const keys = Object.keys(s.gid);
    if (keys.length > 500) delete s.gid[keys[0]];
    return s;
  }

  function addPaid(s, id, n) {
    s = copy(s);
    const e = s.now.concat(s.q).find(x => x.id === id);
    if (!e) return s;
    const was = e.paid > 0;
    e.paid = Math.max(0, Math.min(99, e.paid + n));
    if (!e.paid) delete e.charged;
    if (s.q.includes(e) && was !== e.paid > 0) {
      const rest = s.q.filter(x => x !== e);
      delete e.pin;
      s.q = e.paid > 0 ? putPaid(rest, [e]) : putFree(rest, e);
    }
    return s;
  }

  const toBank = (s, e) => { if (e.paid > 0) s.bank[e.id] = { name: e.name, paid: e.paid }; };

  // Buang di tengah game: baki tak ditolak.
  function remove(s, id) {
    s = copy(s);
    s.now.concat(s.q).filter(e => e.id === id).forEach(e => toBank(s, e));
    s.now = s.now.filter(e => e.id !== id); s.q = s.q.filter(e => e.id !== id);
    return s;
  }
  // Kosongkan di hujung live: game yang tengah main dikira selesai, baki disimpan.
  function clear(s) {
    s = copy(s);
    settle(s.now).concat(s.q).forEach(e => toBank(s, e));
    s.now = []; s.q = [];
    return s;
  }
  function fromBank(s, id) { return s.bank[id] ? join(s, id, s.bank[id].name, true) : s; }
  function dropBank(s, id) { s = copy(s); delete s.bank[id]; return s; }
  function setOpen(s, v) { s = copy(s); s.open = !!v; return s; }

  // Batal langkah terakhir tanpa hilangkan orang yang join selepas langkah tu.
  function undo(s, before, joinedAfter) {
    let r = copy(before);
    r.gid = copy(s.gid);
    const have = new Set(joinedAfter);
    s.now.concat(s.q).filter(e => have.has(e.id)).forEach(e => { r = join(r, e.id, e.name, true); });
    return r;
  }

  // Terima bentuk data TikFinity / TikTok-Live-Connector.
  function readChat(raw) {
    let m; try { m = typeof raw === 'string' ? JSON.parse(raw) : raw; } catch (e) { return null; }
    if (!m || m.event !== 'chat' || !m.data) return null;
    const d = m.data, u = d.user || {};
    const uid = d.uniqueId || u.uniqueId || d.userId || u.userId;
    if (!uid) return null;
    return { id: String(uid).toLowerCase(), name: d.nickname || u.nickname || String(uid), text: String(d.comment || '') };
  }

  const api = { SEATS, PAID_SEATS, fresh, migrate, order, move, setGid, joinGid, join, next, fill, absent, upcoming, setMvp, addPaid, remove, clear, fromBank, dropBank,
    setOpen, undo, readChat, isJoin, cleanName, manualId };
  if (typeof module !== 'undefined') module.exports = api; else root.Mabar = api;
})(this);
