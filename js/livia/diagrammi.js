// Livia: Diagrammi di flusso (simboli, ordine dei passi, passo mancante, decisioni con Sì/No)
// Dipende da: js/common.js, js/quiz.js
(() => {
  const { rnd, pick, choice } = Quiz;
  /* ---- pezzi del diagramma, disegnati in HTML ---- */
  const node = (k, t) => `<span class="fc-node fc-${k}">${t}</span>`;
  const arr = '<span class="fc-arrow">➜</span>';
  const branch = (y, n) => `<span class="fc-branch"><span class="fc-row"><i>Sì</i>${arr}${node('step', y)}</span><span class="fc-row"><i>No</i>${arr}${node('step', n)}</span></span>`;
  const flow = parts => `<div class="fc">${parts.join(arr)}</div>`;

  /* ---- Livello 1: i simboli ---- */
  const SYM = [['Inizio / Fine', node('start', 'Inizio')], ['Azione (un passo da fare)', node('step', 'Azione')],
    ['Domanda con risposta Sì o No', node('ask', '?')], ['Freccia (dove andare dopo)', arr]];
  const simboli = () => {
    const [name, html] = pick(SYM);
    if (Math.random() < .5)
      return { id: 'sy' + name, prompt: 'Come si chiama questo simbolo dei diagrammi di flusso?', html: `<div class="fc">${html}</div>`, big: '', bigClass: 'text', optClass: 'sent',
        options: choice(name, SYM.map(s => s[0])) };
    return { id: 'sz' + name, prompt: `Quale simbolo si usa per: ${name}?`, big: '🔷', optClass: 'mid',
      options: SYM.map(s => ({ label: s[1], html: true, ok: s[0] === name })) };
  };

  /* ---- Livelli 2 e 3: azioni di tutti i giorni ---- */
  const TASKS = [['Lavarsi i denti', ['Prendi lo spazzolino', 'Metti il dentifricio', 'Lava i denti', 'Sciacqua la bocca']],
    ['Lavarsi le mani', ['Apri l\'acqua', 'Metti il sapone', 'Strofina le mani', 'Asciuga le mani']],
    ['Fare un panino', ['Taglia il pane', 'Metti il prosciutto', 'Chiudi il panino', 'Mangia il panino']],
    ['Piantare un seme', ['Fai un buco', 'Metti il seme', 'Copri con la terra', 'Dai un po\' d\'acqua']],
    ['Attraversare la strada', ['Fermati sul marciapiede', 'Guarda a destra e a sinistra', 'Cammina sulle strisce', 'Arriva dall\'altra parte']],
    ['Andare a letto', ['Metti il pigiama', 'Lava i denti', 'Vai a letto', 'Chiudi gli occhi']],
    ['Mettere le scarpe', ['Prendi le scarpe', 'Infila i piedi', 'Allaccia i lacci', 'Cammina']]];
  const ordine = () => {
    const [t, steps] = pick(TASKS), sh = shuffle([0, 1, 2, 3]), L = 'ABCD';
    const letter = j => L[sh.indexOf(j)], right = [0, 1, 2, 3].map(letter).join(' ➜ ');
    const opts = new Set([right]);
    while (opts.size < 4) opts.add(shuffle(L.split('')).join(' ➜ '));
    return { id: 'or' + t + sh.join(''), prompt: `${t}: i passi sono mescolati. Qual è l'ordine giusto?`, big: sh.map((s, i) => `${L[i]}) ${steps[s]}`).join('   ·   '),
      bigClass: 'text', optClass: 'mid', options: [...opts].map(label => ({ label, ok: label === right })) };
  };
  const mancante = () => {
    const [t, steps] = pick(TASKS), k = rnd(0, 3);
    const pool = TASKS.filter(x => x[0] !== t).flatMap(x => x[1]).filter(s => !steps.includes(s));
    return { id: 'mi' + t + k, prompt: `${t}: quale passo manca nel diagramma?`, html: flow([node('start', 'Inizio'), ...steps.map((s, i) => node('step', i === k ? '❓' : s)), node('end', 'Fine')]),
      big: '', bigClass: 'text', optClass: 'sent', options: choice(steps[k], pool) };
  };

  /* ---- Livelli 4 e 5: la decisione (rombo) con Sì e No ---- */
  const DEC = [['Piove?', 'Prendi l\'ombrello', 'Metti gli occhiali da sole', 'Guarda il cielo', 'Oggi piove.', 'Oggi c\'è il sole.'],
    ['Hai fame?', 'Mangia una mela', 'Vai a giocare', 'Pensa a cosa vuoi fare', 'Hai molta fame.', 'Hai appena mangiato.'],
    ['Il semaforo è verde?', 'Attraversa', 'Aspetta', 'Arriva al semaforo', 'Il semaforo è verde.', 'Il semaforo è rosso.'],
    ['È buio?', 'Accendi la luce', 'Apri la finestra', 'Entra in camera', 'In camera è buio.', 'In camera c\'è il sole.'],
    ['Hai sete?', 'Bevi un bicchiere d\'acqua', 'Continua a giocare', 'Fermati un momento', 'Hai molta sete.', 'Hai appena bevuto.'],
    ['Il cane ha fame?', 'Riempi la ciotola', 'Fagli una carezza', 'Guarda il cane', 'Il cane ha fame.', 'Il cane ha già mangiato.'],
    ['Fa freddo?', 'Metti il cappotto', 'Metti la maglietta', 'Guarda il termometro', 'Fuori fa freddo.', 'Fuori fa caldo.']];
  const diagramma = (d, ask) => flow([node('start', 'Inizio'), node('step', d[3]), node('ask', ask), branch(d[1], d[2]), node('end', 'Fine')]);
  const segui = () => {
    const d = pick(DEC), yes = Math.random() < .5, ans = yes ? d[1] : d[2];
    const pool = DEC.flatMap(x => [x[1], x[2]]).filter(x => x !== d[1] && x !== d[2]);
    return { id: 'sg' + d[0] + yes, prompt: `Segui il diagramma. ${yes ? d[4] : d[5]} Che cosa fai?`, html: diagramma(d, d[0]), big: '', bigClass: 'text', optClass: 'sent',
      options: [{ label: ans, ok: true }, ...[yes ? d[2] : d[1], ...shuffle(pool).slice(0, 2)].map(label => ({ label }))] };   // c'è sempre anche l'altra strada
  };
  const domanda = () => {
    const d = pick(DEC);
    return { id: 'dq' + d[0], prompt: 'Quale domanda va nel rombo?', html: diagramma(d, '❓'), big: '', bigClass: 'text', optClass: 'sent',
      options: choice(d[0], DEC.map(x => x[0])) };
  };

  Quiz.mount({
    el: $('lFlow'), key: 'livia-flow-level', tab: 'flow', lang: null,
    praise: ['🌟 Esatto!', '🌟 Bravissima Livia!', '🌟 Perfetto!'], retryOk: '✅ Giusto! Al prossimo, al primo colpo!', tryAgain: '🤔 Ci sei quasi, riprova!',
    levels: [
      { name: 'I simboli', intro: 'Ovale, rettangolo, rombo e freccia: ogni forma ha un compito.', make: simboli },
      { name: 'Metti in ordine', intro: 'Un diagramma dice i passi uno dopo l\'altro, nell\'ordine giusto.', make: ordine },
      { name: 'Il passo mancante', intro: 'Completa il diagramma con il passo che manca.', make: mancante },
      { name: 'Sì o No?', intro: 'Il rombo è una domanda: la risposta Sì o No cambia la strada.', make: segui },
      { name: 'La domanda giusta', intro: 'Guarda le due strade e scopri qual è la domanda del rombo.', make: domanda }
    ]
  });
})();
