/* Simpan dan kongsi keadaan antara panel (dock OBS) dan kad skrin (browser source). */
(function (root) {
  const KEY = 'paperbag-mabar-v1';
  let ch = null; try { ch = new BroadcastChannel(KEY); } catch (e) {}
  function load() {
    try {
      const s = JSON.parse(localStorage.getItem(KEY));
      if (s && Array.isArray(s.now) && Array.isArray(s.q) && s.bank) return root.Mabar.migrate(s);
    } catch (e) {}
    return root.Mabar.fresh();
  }
  function save(s) {
    try { localStorage.setItem(KEY, JSON.stringify(s)); } catch (e) {}
    if (ch) ch.postMessage(s);
  }
  function watch(fn) {
    let last = '';
    const go = s => { const j = JSON.stringify(s); if (j !== last) { last = j; fn(s); } };
    const read = () => go(load());
    if (ch) ch.onmessage = e => go(e.data);
    addEventListener('storage', e => { if (e.key === KEY) read(); });
    setInterval(read, 1000);
    read();
  }
  root.Store = { load, save, watch };
})(this);
