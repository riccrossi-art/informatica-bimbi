// Livia: Le mie storie. Un "gufo scrittore" guida passo dopo passo (inizio, problema, avventura, fine),
// poi la storia si salva sul dispositivo. Tutto in locale: niente viene inviato a nessuno.
// L'assistente è la funzione coach(): se un giorno si vorrà un'intelligenza artificiale, basta sostituire solo quella.
// Dipende da: js/common.js
(() => {
  const root = $('lStorie'), KEY = 'livia-storie', DRAFT = 'livia-storie-bozza';
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', '\'': '&#39;' }[c]));
  const store = {
    get(k, d) { try { const v = JSON.parse(localStorage.getItem(k)); return v === null ? d : v; } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch (e) { return false; } },
    del(k) { try { localStorage.removeItem(k); } catch (e) {} }
  };
  let stories = store.get(KEY, []), cur = null, sureId = null, sureT = null, flash = '', coachT = null;

  /* ---- i quattro passi della storia ---- */
  const STEPS = [
    { k: 'inizio', ico: '🏡', t: 'L\'inizio', ask: 'Chi è il protagonista? Dove si trova? Com\'è quel posto?', more: 'come si chiama il protagonista, dove si trova, che tempo fa?', starts: ['C\'era una volta…', 'Tanto tempo fa…', 'In un luogo lontano…', 'Una mattina…'] },
    { k: 'problema', ico: '⚡', t: 'Il problema', ask: 'Che cosa succede? Quale guaio deve affrontare il protagonista?', more: 'che cosa succede, chi o che cosa crea il guaio, come si sente il protagonista?', starts: ['Un giorno…', 'All\'improvviso…', 'Ma ecco un guaio…', 'Purtroppo…'] },
    { k: 'avventura', ico: '🧭', t: 'L\'avventura', ask: 'Che cosa fa il protagonista per risolvere il problema? Chi lo aiuta?', more: 'che cosa prova a fare, chi incontra, che cosa dice?', starts: ['Allora…', 'Per fortuna…', 'Insieme…', 'Dopo tanta fatica…'] },
    { k: 'fine', ico: '🌈', t: 'La fine', ask: 'Come finisce la storia? Che cosa è cambiato?', more: 'come si risolve tutto, come si sente il protagonista, che cosa ha imparato?', starts: ['Finalmente…', 'Alla fine…', 'Da quel giorno…', 'E vissero felici e contenti.'] }
  ];
  const WORDS = ['coraggioso', 'buffo', 'misterioso', 'velocissimo', 'brillante', 'gentile', 'enorme', 'segreto', 'corse', 'saltò', 'scoprì', 'sorrise', 'gridò', 'si nascose'];
  const DICE = {
    p: [['un drago gentile', '🐉'], ['una principessa coraggiosa', '👸'], ['un robot pasticcione', '🤖'], ['un gatto parlante', '🐱'], ['un piccolo astronauta', '🧑‍🚀'], ['una fata dispettosa', '🧚'], ['un pirata golosissimo', '🏴‍☠️']],
    l: [['in un castello sotto il mare', '🏰'], ['in una foresta magica', '🌳'], ['su un pianeta lontano', '🪐'], ['in una città di biscotti', '🍪'], ['su una nave in mezzo alle onde', '⛵'], ['in cima a una montagna altissima', '⛰️']],
    o: [['con una chiave d\'oro', '🗝️'], ['con una mappa misteriosa', '🗺️'], ['con un uovo che brilla', '🥚'], ['con una bacchetta magica', '🪄'], ['con un libro che canta', '📖'], ['con un mantello invisibile', '🧥']]
  };
  const COVERS = ['🐉', '👸', '🤖', '🐱', '🧑‍🚀', '🧚', '🏴‍☠️', '🏰', '🌳', '🚀', '🦄', '🌈', '🐶', '⭐', '🦊', '🐢'];

  /* ---- l'assistente: domande e consigli in base a quello che Livia ha scritto ---- */
  const KEYQ = [[/drago/i, 'Com\'è il drago? Di che colore è e che cosa sa fare?'], [/principess|principe|regina|\bre\b/i, 'Com\'è il personaggio? Che cosa desidera di più?'],
    [/castello|torre/i, 'Com\'è il castello? Chi ci abita?'], [/bosco|foresta|alber/i, 'Che cosa si vede e si sente nel bosco? Rumori, profumi, animali…'],
    [/mare|oceano|onde|nave|pirat/i, 'Come sono le onde? Che cosa c\'è sotto il mare?'], [/robot|astronav|pianeta|spazio|stell/i, 'Com\'è fatto quel posto nello spazio? Che rumore fa l\'astronave?'],
    [/gatto|cane|coniglio|animale|cavallo|uccell|volpe/i, 'Come si chiama l\'animale? Che cosa gli piace fare?'], [/magi|incant|bacchetta|fata|mago/i, 'Che cosa riesce a fare la magia? C\'è una formula magica?'],
    [/paura|buio|temp/i, 'Come si sente il protagonista? Come fa a farsi coraggio?'], [/tesoro|mappa|chiave/i, 'Dove si trova il tesoro? Che cosa c\'è dentro?']];
  function coach(s, text) {
    const t = text.trim(), tips = [];
    if (!t) return { tips: [s.ask], ok: false };
    if (t.length < 30) tips.push(`Aggiungi un dettaglio: ${s.more}`);
    if (!/^[A-ZÀ-Ý«"“–-]/.test(t)) tips.push('Comincia con la lettera maiuscola.');
    if (!/[.!?…»"”]$/.test(t)) tips.push('Metti un punto, un ! o un ? alla fine.');
    if ((t.match(/\be poi\b/gi) || []).length >= 2) tips.push('Hai scritto "e poi" tante volte: prova con "allora", "dopo" o "all\'improvviso".');
    if (t.length >= 30) { const q = KEYQ.find(([re]) => re.test(t)); if (q) tips.push(q[1]); }
    if (s.k === 'avventura' && t.length >= 40 && !/[«"“–]/.test(t)) tips.push('Prova a far parlare un personaggio: scrivi che cosa dice tra virgolette « ».');
    if (s.k === 'fine' && t.length >= 30 && !/(felic|insieme|impar|finalmente|da quel giorno)/i.test(t)) tips.push('Come si sente il protagonista alla fine? Ha imparato qualcosa?');
    return tips.length ? { tips: tips.slice(0, 2), ok: false } : { tips: ['🌟 Bella parte! Premi 🔊 per ascoltarla.'], ok: true };
  }

  /* ---- voce ---- */
  const stop = () => { try { speechSynthesis.cancel(); } catch (e) {} };
  function readAloud(text) {
    if (!('speechSynthesis' in window)) return;
    const ss = speechSynthesis, parts = (text.match(/[^.!?…]+[.!?…]*/g) || [text]).map(x => x.trim()).filter(Boolean);
    const go = () => parts.forEach(p => { const u = new SpeechSynthesisUtterance(p); u.lang = 'it-IT'; ss.speak(u); });
    if (ss.speaking || ss.pending) { ss.cancel(); setTimeout(go, 80); } else go();
  }
  const fullText = s => [s.title, ...STEPS.map(p => (s.text || {})[p.k])].filter(Boolean).join('. ').replace(/\.\./g, '.');
  const words = s => STEPS.map(p => (s.text || {})[p.k] || '').join(' ').split(/\s+/).filter(Boolean).length;
  const saveDraft = () => store.set(DRAFT, cur);
  const cap = x => x.charAt(0).toUpperCase() + x.slice(1);

  /* ---- schermate ---- */
  const card = s => `<div class="st-card" data-id="${s.id}"><span class="st-cover">${esc(s.cover || '📖')}</span><div class="st-info"><b>${esc(s.title || 'Senza titolo')}</b><small>${new Date(s.updated || s.id).toLocaleDateString('it-IT')} · ${words(s)} parole</small></div>`
    + `<button class="st-ic" data-a="read" aria-label="Leggi">📖</button><button class="st-ic" data-a="edit" aria-label="Modifica">✏️</button><button class="st-ic${sureId === s.id ? ' sure' : ''}" data-a="del" aria-label="Elimina">${sureId === s.id ? '❓' : '🗑️'}</button></div>`;

  function home() {
    cur = null; stop();
    const draft = store.get(DRAFT, null);
    root.innerHTML = (flash ? `<div class="st-flash">${flash}</div>` : '') + '<div class="st-top"><button class="qz-btn" data-a="new">✨ Nuova storia</button></div>'
      + (draft ? `<div class="st-banner">📝 Hai una storia a metà${draft.title ? ': <b>' + esc(draft.title) + '</b>' : ''}. <button class="qz-btn" data-a="resume">Riprendi</button> <button class="st-link" data-a="drop">Butta via</button></div>` : '')
      + (stories.length ? `<div class="st-list">${stories.map(card).join('')}</div>` : '<p class="st-empty">Non hai ancora storie salvate. Inventane una! Il gufo Gufetto ti aiuta a scriverla passo dopo passo.</p>')
      + '<details class="st-backup"><summary>💾 Copia di sicurezza</summary><p>Le storie sono salvate su questo iPad. Per non perderle, copia questo testo e conservalo (per esempio in un messaggio o in Note). Per rimetterle, incollalo qui e premi Ripristina.</p>'
      + '<textarea id="stBackup" rows="3" spellcheck="false"></textarea><div class="st-btns"><button class="qz-btn" data-a="bk-copy">📋 Copia</button><button class="qz-btn" data-a="bk-restore">♻️ Ripristina dal testo</button></div><div class="st-note" id="stNote"></div></details>';
    root.querySelector('#stBackup').value = JSON.stringify(stories);
    flash = '';
  }
  const dieHtml = d => cur.dice ? `<span>${DICE[d][cur.dice[d]][1]}</span><small>${DICE[d][cur.dice[d]][0]}</small>` : '<span>❓</span><small>…</small>';
  function editor() {
    const n = cur.step, total = STEPS.length + 2, s = STEPS[n - 1];
    const head = `<div class="st-head"><span class="st-step" aria-label="Passo ${n + 1} di ${total}">${'●'.repeat(n + 1)}${'○'.repeat(total - n - 1)}</span><button class="st-link" data-a="exit">✖ Esci (la bozza resta salvata)</button></div>`;
    let body;
    if (n === 0) {
      body = `<div class="st-bubble">🦉 <span>Ciao, sono Gufetto! Cominciamo: tira i dadi per trovare un'idea, oppure inventa tu il protagonista.</span></div>`
        + `<div class="st-dice">${['p', 'l', 'o'].map(d => `<div class="st-die" id="die-${d}">${dieHtml(d)}</div>`).join('')}</div>`
        + '<div class="st-btns"><button class="qz-btn" data-a="roll">🎲 Tira i dadi</button></div>'
        + `<label class="st-lab">Oppure scrivi la tua idea:<input id="stIdea" type="text" maxlength="140" value="${esc(cur.idea || '')}" placeholder="Un coniglio astronauta che…"></label>`
        + '<div class="st-btns"><button class="qz-btn go" data-a="next">Avanti ➡️</button></div>';
    } else if (n <= 4) {
      body = `<div class="st-bubble">🦉 <span><b>${s.ico} ${s.t}.</b> ${s.ask}${cur.idea ? `<br><i>Idea: ${esc(cur.idea)}</i>` : ''}</span></div>`
        + `<textarea id="stText" rows="4" maxlength="900" placeholder="Scrivi qui… (puoi anche dettare con il microfono 🎤 della tastiera)">${esc(cur.text[s.k] || '')}</textarea>`
        + `<div class="st-chips">${s.starts.map(x => `<button class="st-chip" data-a="chip" data-t="${esc(x)}">${esc(x)}</button>`).join('')}</div>`
        + `<div class="st-chips words">${WORDS.map(x => `<button class="st-chip" data-a="chip" data-t="${esc(x)}">${esc(x)}</button>`).join('')}</div>`
        + '<div class="st-coach" id="stCoach" aria-live="polite"></div>'
        + '<div class="st-btns"><button class="st-btn2" data-a="back">⬅️ Indietro</button><button class="qz-btn" data-a="listen">🔊 Ascolta</button><button class="qz-btn go" data-a="next">Avanti ➡️</button></div>';
    } else {
      body = '<div class="st-bubble">🦉 <span>Che bella storia! Dai un titolo e scegli una copertina.</span></div>'
        + `<label class="st-lab">Titolo:<input id="stTitle" type="text" maxlength="60" value="${esc(cur.title || '')}" placeholder="Il drago e la chiave d'oro"></label>`
        + `<div class="st-covers">${COVERS.map(c => `<button class="st-cv${cur.cover === c ? ' sel' : ''}" data-a="cover" data-c="${c}">${c}</button>`).join('')}</div>`
        + `<div class="st-preview">${STEPS.map(p => cur.text[p.k] ? `<p>${esc(cur.text[p.k])}</p>` : '').join('')}</div>`
        + '<div class="st-btns"><button class="st-btn2" data-a="back">⬅️ Indietro</button><button class="qz-btn" data-a="listen-all">🔊 Ascolta tutta la storia</button><button class="qz-btn go" data-a="save">💾 Salva la storia</button></div>';
    }
    root.innerHTML = head + body;
    if (n >= 1 && n <= 4) refreshCoach();
  }
  function refreshCoach() {
    const el = root.querySelector('#stCoach'), ta = root.querySelector('#stText');
    if (!el || !ta) return;
    const c = coach(STEPS[cur.step - 1], ta.value);
    el.className = 'st-coach' + (c.ok ? ' ok' : '');
    el.innerHTML = '🦉 ' + c.tips.map(esc).join('<br>🦉 ');
  }
  function readView(id) {
    const s = stories.find(x => x.id === id);
    if (!s) return home();
    stop();
    root.innerHTML = `<div class="st-read"><div class="st-rtitle"><span class="st-cover big">${esc(s.cover || '📖')}</span><h3>${esc(s.title || 'Senza titolo')}</h3></div>`
      + STEPS.map(p => s.text[p.k] ? `<p>${esc(s.text[p.k])}</p>` : '').join('')
      + `<div class="st-btns" data-id="${id}"><button class="st-btn2" data-a="home">⬅️ Le mie storie</button><button class="qz-btn" data-a="rv-listen">🔊 Ascolta</button><button class="qz-btn" data-a="edit">✏️ Modifica</button></div></div>`;
  }

  /* ---- azioni ---- */
  const idOf = b => { const h = b.closest('[data-id]'); return h ? +h.dataset.id : null; };
  root.addEventListener('click', e => {
    const b = e.target.closest('[data-a]');
    if (!b) return;
    const a = b.dataset.a, id = idOf(b), ta = root.querySelector('#stText');
    if (a === 'new') { cur = { step: 0, idea: '', dice: null, title: '', cover: '', text: {} }; saveDraft(); editor(); }
    else if (a === 'resume') { cur = store.get(DRAFT, null); cur ? editor() : home(); }
    else if (a === 'drop') { store.del(DRAFT); home(); }
    else if (a === 'read') readView(id);
    else if (a === 'home') home();
    else if (a === 'rv-listen') { const s = stories.find(x => x.id === id); if (s) readAloud(fullText(s)); }
    else if (a === 'edit') {
      const s = stories.find(x => x.id === id);
      if (!s) return;
      cur = { id: s.id, step: 1, idea: s.idea || '', dice: null, title: s.title || '', cover: s.cover || '', text: { ...s.text } }; saveDraft(); editor();
    } else if (a === 'del') {
      if (sureId !== id) { sureId = id; clearTimeout(sureT); sureT = setTimeout(() => { sureId = null; if (!cur && root.querySelector('.st-list')) home(); }, 3000); home(); return; }
      stories = stories.filter(x => x.id !== id); store.set(KEY, stories); sureId = null; flash = '🗑️ Storia eliminata.'; home();
    } else if (a === 'roll') {
      cur.dice = { p: Math.random() * DICE.p.length | 0, l: Math.random() * DICE.l.length | 0, o: Math.random() * DICE.o.length | 0 };
      cur.idea = cap(`${DICE.p[cur.dice.p][0]}, ${DICE.l[cur.dice.l][0]}, ${DICE.o[cur.dice.o][0]}.`);
      ['p', 'l', 'o'].forEach(d => { root.querySelector('#die-' + d).innerHTML = dieHtml(d); });
      root.querySelector('#stIdea').value = cur.idea; saveDraft();
    } else if (a === 'next') {
      if (cur.step >= 1 && cur.step <= 4 && ta.value.trim().length < 15) {
        const el = root.querySelector('#stCoach'); el.className = 'st-coach warn'; el.innerHTML = '🦉 Scrivi almeno una frase prima di andare avanti!'; return;
      }
      cur.step++; saveDraft(); editor(); window.scrollTo({ top: 0 });
    } else if (a === 'back') { cur.step = Math.max(cur.id ? 1 : 0, cur.step - 1); saveDraft(); editor(); }
    else if (a === 'exit') { saveDraft(); home(); }
    else if (a === 'listen') readAloud(ta.value);
    else if (a === 'listen-all') readAloud(fullText(cur));
    else if (a === 'chip' && ta) {
      const t = b.dataset.t, s0 = ta.selectionStart || ta.value.length, e0 = ta.selectionEnd || s0;
      const before = ta.value.slice(0, s0), pre = before && !/\s$/.test(before) ? ' ' : '';
      ta.value = before + pre + t + ' ' + ta.value.slice(e0);
      ta.dispatchEvent(new Event('input', { bubbles: true }));
    } else if (a === 'cover') { cur.cover = b.dataset.c; saveDraft(); root.querySelectorAll('.st-cv').forEach(x => x.classList.toggle('sel', x === b)); }
    else if (a === 'save') {
      const now = Date.now(), data = { id: cur.id || now, title: (cur.title || '').trim() || 'Senza titolo', cover: cur.cover || '📖', idea: cur.idea, text: cur.text, updated: now };
      stories = cur.id ? stories.map(x => x.id === cur.id ? data : x) : [data, ...stories];
      const ok = store.set(KEY, stories); store.del(DRAFT);
      flash = ok ? '🎉 Storia salvata! Bravissima!' : '⚠️ Non riesco a salvare su questo dispositivo: usa la copia di sicurezza.'; home();
    } else if (a === 'bk-copy') {
      const t = root.querySelector('#stBackup'), note = root.querySelector('#stNote');
      t.select();
      try { navigator.clipboard.writeText(t.value).then(() => { note.textContent = '✅ Copiato!'; }, () => { document.execCommand('copy'); note.textContent = '✅ Copiato!'; }); } catch (err) { document.execCommand('copy'); note.textContent = 'Testo selezionato: premi Copia.'; }
    } else if (a === 'bk-restore') {
      const note = root.querySelector('#stNote');
      try {
        const list = JSON.parse(root.querySelector('#stBackup').value);
        if (!Array.isArray(list)) throw 0;
        const add = list.filter(x => x && typeof x.text === 'object' && !stories.some(s => s.id === x.id)).map(x => ({ id: +x.id || Date.now(), title: String(x.title || 'Senza titolo'), cover: String(x.cover || '📖'), idea: String(x.idea || ''), text: x.text, updated: +x.updated || Date.now() }));
        stories = [...stories, ...add].sort((p, q) => q.updated - p.updated); store.set(KEY, stories);
        flash = add.length ? `♻️ ${add.length === 1 ? 'Ripristinata 1 storia' : 'Ripristinate ' + add.length + ' storie'}.` : 'Nessuna storia nuova da ripristinare.'; home();
      } catch (err) { note.textContent = '⚠️ Il testo non è una copia di sicurezza valida.'; }
    }
  });
  root.addEventListener('input', e => {
    if (!cur) return;
    if (e.target.id === 'stText') { cur.text[STEPS[cur.step - 1].k] = e.target.value; saveDraft(); clearTimeout(coachT); coachT = setTimeout(refreshCoach, 350); }
    else if (e.target.id === 'stIdea') { cur.idea = e.target.value; saveDraft(); }
    else if (e.target.id === 'stTitle') { cur.title = e.target.value; saveDraft(); }
  });
  document.addEventListener('tabchange', e => {
    if (e.detail !== 'storie') { stop(); return; }
    if (cur) editor(); else { stories = store.get(KEY, []); home(); }
  });
  home();
})();
