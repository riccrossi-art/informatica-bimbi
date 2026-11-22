// Pietro: Spazio (esplora il sistema solare, lancia il razzo, quiz dello spazio)
// Dipende da: js/common.js, js/quiz.js
(() => {
  const { rnd, pick } = Quiz;
  // nome, sfumatura, grandezza (rem), cosa dice la voce, colore, anello
  const B = [
    ['Sole', 'radial-gradient(circle at 35% 35%,#FEF08A,#F59E0B 55%,#EA580C)', 3.6, 'Il Sole! È una grande stella gialla: ci dà luce e calore.', 'giallo'],
    ['Mercurio', 'radial-gradient(circle at 35% 35%,#E5E7EB,#9CA3AF 70%,#6B7280)', 1.3, 'Mercurio, il pianeta più vicino al Sole. È piccolo e grigio.', 'grigio'],
    ['Venere', 'radial-gradient(circle at 35% 35%,#FEF3C7,#FBBF24 60%,#D97706)', 1.7, 'Venere, il pianeta giallo. Fa tanto caldo!', 'giallo'],
    ['Terra', 'radial-gradient(circle at 35% 35%,#93C5FD,#2563EB 55%,#16A34A 100%)', 1.8, 'La Terra! È il nostro pianeta, blu e verde. Ci vivono le persone, gli animali e anche Pietro!', 'blu e verde'],
    ['Marte', 'radial-gradient(circle at 35% 35%,#FCA5A5,#DC2626 65%,#7F1D1D)', 1.5, 'Marte, il pianeta rosso.', 'rosso'],
    ['Giove', 'linear-gradient(180deg,#FDBA74 0 18%,#FFF7ED 18% 30%,#EA580C 30% 48%,#FED7AA 48% 60%,#C2410C 60% 78%,#FDBA74 78%)', 3, 'Giove, il pianeta più grande di tutti!', 'arancione'],
    ['Saturno', 'radial-gradient(circle at 35% 35%,#FEF9C3,#EAB308 65%,#A16207)', 2.4, 'Saturno, il pianeta con gli anelli.', 'con gli anelli', true],
    ['Urano', 'radial-gradient(circle at 35% 35%,#CFFAFE,#22D3EE 65%,#0E7490)', 2, 'Urano, il pianeta azzurro e freddo.', 'azzurro'],
    ['Nettuno', 'radial-gradient(circle at 35% 35%,#BFDBFE,#2563EB 60%,#1E3A8A)', 2, 'Nettuno, il pianeta blu scuro, lontanissimo.', 'blu scuro']
  ].map(([n, g, s, say, color, ring]) => ({ n, g, s, say, color, ring: !!ring }));
  const dot = (b, s) => `<span class="planet${b.ring ? ' ring' : ''}" style="--b:${b.g};--s:${s}rem"></span>`;
  const sleep = ms => new Promise(r => setTimeout(r, ms));

  /* ---------- Esplora e lancia il razzo ---------- */
  const scene = $('spaceScene'), msg = $('spaceMsg');
  scene.innerHTML = `<div class="sp-row">${B.map((b, i) => `<button class="sp-body" data-i="${i}">${dot(b, b.s)}<small>${b.n}</small></button>`).join('')}</div><div class="rocket" aria-hidden="true">🚀</div>`;
  const rocket = scene.querySelector('.rocket'), bodies = [...scene.querySelectorAll('.sp-body')];
  let target = null, nextPlanet = 1, going = false;
  const home = () => { rocket.style.transition = 'none'; rocket.style.left = '.6rem'; rocket.style.top = '.3rem'; void rocket.offsetWidth; rocket.style.transition = ''; };
  home();

  scene.addEventListener('click', e => {
    const b = e.target.closest('.sp-body');
    if (!b || going) return;
    target = +b.dataset.i;
    bodies.forEach(x => x.classList.toggle('sel', x === b));
    setStatus(msg, `${B[target].n}: ${B[target].say}`, '#C7D2FE');
    speak(B[target].say);
  });
  $('rocketGo').onclick = async () => {
    if (going) return;
    going = true; setBusy(true);
    const i = target !== null && target > 0 ? target : nextPlanet;
    if (target === null || target <= 0) nextPlanet = nextPlanet >= B.length - 1 ? 1 : nextPlanet + 1;
    bodies.forEach(x => x.classList.toggle('sel', +x.dataset.i === i));
    home();
    for (const w of ['Tre', 'Due', 'Uno']) { setStatus(msg, w + '…', '#FDE68A'); speak(w); await sleep(900); }
    setStatus(msg, '🚀 Via!', '#FDE68A'); speak('Via!');
    const el = bodies[i];
    rocket.style.left = (el.offsetLeft + el.offsetWidth / 2 - 18) + 'px';
    rocket.style.top = Math.max(0, el.offsetTop - 44) + 'px';
    await sleep(2700);
    setStatus(msg, `🌟 Siamo arrivati su ${B[i].n}!`, '#BBF7D0'); speak(`Siamo arrivati su ${B[i].n}! ${B[i].say}`);
    target = null; going = false; setBusy(false);
  };
  document.addEventListener('tabchange', e => { if (e.detail !== 'space' && going) { going = false; setBusy(false); } });

  /* ---------- Quiz dello spazio ---------- */
  const WORD = ['', 'Uno', 'Due', 'Tre', 'Quattro', 'Cinque'];
  const P = B.slice(1);
  const planetOpts = (t, n = 3) => shuffle([t, ...shuffle(P.filter(x => x !== t)).slice(0, n - 1)]).map(b => ({ label: dot(b, 3), html: true, ok: b === t, say: b.n }));
  const SKY = [['Il Sole', '☀️'], ['La Luna', '🌙'], ['La Terra', '🌍'], ['Una stella', '⭐'], ['Un razzo', '🚀'], ['Un pianeta con gli anelli', '🪐']];
  const THINGS = [['il razzo', '🚀'], ['l\'astronauta', '🧑‍🚀'], ['il disco volante', '🛸'], ['l\'alieno', '👽'], ['la cometa', '☄️'], ['la stella', '⭐'], ['la Luna', '🌙'], ['il Sole', '☀️'], ['il telescopio', '🔭'], ['il satellite', '🛰️']];
  const emojiQ = (list, prefix) => () => {
    const t = pick(list), others = shuffle(list.filter(x => x !== t)).slice(0, 2);
    return { id: prefix + t[0], prompt: `Dov'è ${t[0].toLowerCase()}?`.replace('Dov\'è un', 'Dov\'è un'), big: '🔭', bigClass: 'emoji', say: `Tocca ${t[0].toLowerCase()}!`, sayOk: `${t[0]}! Bravo Pietro!`, optClass: 'emoji',
      options: shuffle([t, ...others]).map(x => ({ label: x[1], ok: x === t, say: x[0] })) };
  };
  const colori = () => {
    const t = pick(P.slice(0, 8));
    return { id: 'pc' + t.n, prompt: `Tocca ${t.n}, il pianeta ${t.color}!`, big: '🪐', bigClass: 'emoji', say: `Tocca ${t.n}, il pianeta ${t.color}!`, sayOk: `Sì! ${t.n}! Bravo Pietro!`, optClass: 'emoji', options: planetOpts(t) };
  };
  const stelle = () => {
    const n = rnd(1, 5), nums = shuffle([1, 2, 3, 4, 5].filter(x => x !== n)).slice(0, 2);
    return { id: 'st' + n, prompt: 'Quante stelle ci sono?', big: Array(n).fill('⭐').join(' '), bigClass: 'emoji', say: 'Quante stelle ci sono?', sayOk: `${WORD[n]}! Bravo Pietro!`, optClass: 'num',
      options: [{ label: n, ok: true, say: WORD[n] }, ...nums.map(x => ({ label: x, say: WORD[x] }))] };
  };
  const FACTS = [['Dov\'è il pianeta con gli anelli?', 'Saturno'], ['Dov\'è il pianeta dove viviamo?', 'Terra'], ['Dov\'è il pianeta rosso?', 'Marte'], ['Dov\'è il pianeta più grande?', 'Giove'], ['Dov\'è il pianeta più vicino al Sole?', 'Mercurio']];
  const indovina = () => {
    const [q, n] = pick(FACTS), t = B.find(b => b.n === n);
    return { id: 'in' + n, prompt: q, big: '🤔', bigClass: 'emoji', say: q, sayOk: `Sì! ${t.n}! Bravissimo!`, optClass: 'emoji', options: planetOpts(t) };
  };
  Quiz.mount({
    el: $('pSpaceQuiz'), key: 'pietro-space-level', tab: 'spacequiz', lang: 'it-IT',
    praise: ['🌟 Bravo Pietro!', '🌟 Che bravo!', '🌟 Evviva!'], retryOk: '✅ Giusto! Al prossimo, al primo colpo!', tryAgain: '🤔 Riprova!', levelUpSay: 'Evviva! Livello superato!',
    levels: [
      { name: 'Sole, Luna e Terra', intro: 'Tocca quello giusto!', make: emojiQ(SKY, 'sk') },
      { name: 'Pianeti colorati', intro: 'Ogni pianeta ha il suo colore!', make: colori },
      { name: 'Conta le stelle', intro: 'Quante stelle ci sono nel cielo?', make: stelle },
      { name: 'Cose dello spazio', intro: 'Razzi, astronauti e tante altre cose!', make: emojiQ(THINGS, 'th') },
      { name: 'Indovina il pianeta', intro: 'Quale pianeta è?', make: indovina }
    ]
  });
})();
