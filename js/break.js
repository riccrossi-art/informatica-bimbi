// Pausa ogni 15 minuti di gioco: chiede se fare una pausa o far giocare il fratello/la sorella.
// Conta solo il tempo con la pagina visibile, ricorda il tempo anche se si cambia pagina,
// e aspetta che finisca un gioco a tempo prima di disturbare (data-busy).
// Prove: aggiungi all'indirizzo ?break=10&pause=5 (secondi) per provare con tempi brevi.
// Dipende da: js/common.js
function initBreak(cfg) {
  const q = new URLSearchParams(location.search);
  const LIMIT = +q.get('break') || 15 * 60;          // secondi di gioco prima della domanda
  const PAUSE = +q.get('pause') || 5 * 60;           // durata della pausa
  const SNOOZE = Math.min(5 * 60, LIMIT);            // "ancora 5 minuti"
  const ALLOW_SNOOZE = true;                         // false = niente "Ancora 5 minuti"
  const KEY = 'break-state', now = () => Date.now();
  let st = null;
  try { st = JSON.parse(localStorage.getItem(KEY)); } catch (e) {}
  const stale = st && now() - st.last > 30 * 60 * 1000 && !(st.until > now());   // tablet lasciato da solo: si riparte da zero
  if (!st || st.who !== cfg.who || stale) st = { who: cfg.who, secs: 0, until: 0 };
  const save = () => { st.last = now(); try { localStorage.setItem(KEY, JSON.stringify(st)); } catch (e) {} };
  save();

  const ov = document.createElement('div');
  ov.className = 'break-overlay';
  ov.setAttribute('role', 'dialog');
  ov.setAttribute('aria-modal', 'true');
  ov.hidden = true;
  document.body.appendChild(ov);
  const open = html => { ov.innerHTML = html; ov.hidden = false; ov.style.display = 'flex'; const b = ov.querySelector('button:not([hidden])'); if (b) b.focus(); };
  const close = () => { ov.hidden = true; ov.style.display = 'none'; ov.innerHTML = ''; };
  const minutes = LIMIT >= 60 ? `${Math.round(LIMIT / 60)} minuti` : `${LIMIT} secondi`;
  let pauseTimer = null;

  function ask() {
    open(`<div class="break-card"><div class="break-ico">⏰</div><h2>Sono passati ${minutes}!</h2><p>${cfg.name}, che cosa preferisci?</p>
      <button class="break-btn rest" data-act="rest">🌿 Faccio una pausa</button>
      <button class="break-btn swap" data-act="swap">${cfg.other.emoji} Fai giocare ${cfg.other.name}</button>
      ${ALLOW_SNOOZE ? '<button class="break-link" data-act="more">Ancora 5 minuti</button>' : ''}</div>`);
    speak(`${cfg.name}, sono passati ${minutes}. Vuoi fare una pausa o far giocare ${cfg.other.name}?`);
  }
  function rest(until) {
    st.until = until; save();
    open(`<div class="break-card"><div class="break-ico">🌿</div><h2>Pausa!</h2><p>Bevi un po' d'acqua, fai qualche passo e guarda lontano.</p>
      <div class="break-time"></div><button class="break-btn go" data-act="back" hidden>▶️ Torna a giocare</button></div>`);
    const time = ov.querySelector('.break-time'), back = ov.querySelector('[data-act=back]');
    clearInterval(pauseTimer);
    const tick = () => {
      const left = Math.max(0, Math.ceil((st.until - now()) / 1000));
      time.textContent = left > 0 ? `${Math.floor(left / 60)}:${String(left % 60).padStart(2, '0')}` : '✅ Pausa finita!';
      if (left <= 0) { clearInterval(pauseTimer); back.hidden = false; back.focus(); }
    };
    tick();
    pauseTimer = setInterval(tick, 500);
  }

  ov.addEventListener('click', e => {
    const b = e.target.closest('[data-act]');
    if (!b) return;
    const act = b.dataset.act;
    if (act === 'rest') rest(now() + PAUSE * 1000);
    else if (act === 'more') { st.secs = Math.max(0, LIMIT - SNOOZE); save(); close(); }
    else if (act === 'back') { clearInterval(pauseTimer); st.until = 0; st.secs = 0; save(); close(); }
    else if (act === 'swap') {                         // il tempo riparte da zero per l'altro bambino
      try { localStorage.setItem(KEY, JSON.stringify({ who: cfg.other.who, secs: 0, until: 0, last: now() })); } catch (e) {}
      location.href = cfg.other.url + location.search;
    }
  });

  setInterval(() => {
    if (document.hidden || !ov.hidden) return;         // conta solo con la pagina visibile e senza finestra aperta
    st.secs++;
    if (st.secs % 5 === 0) save();
    if (st.secs >= LIMIT && !document.body.hasAttribute('data-busy')) ask();
  }, 1000);
  document.addEventListener('visibilitychange', save);
  addEventListener('pagehide', save);
  if (st.until > now()) rest(st.until);                // se si ricarica la pagina durante la pausa, la pausa continua
}
