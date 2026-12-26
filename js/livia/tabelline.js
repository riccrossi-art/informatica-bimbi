// Livia: Tabelline fino al 10 (si sceglie la tabellina da allenare, oppure "tutte")
// Dipende da: js/common.js, js/quiz.js
(() => {
  const { rnd, pick, numOptions } = Quiz;
  const TABLES = [2, 3, 4, 5, 6, 7, 8, 9, 10];
  const num = (big, ans, prompt, d) => ({ id: prompt + big, prompt, big, optClass: 'num', options: numOptions(ans, 4, d) });
  const domanda = n => () => {                       // n = tabellina scelta; senza n = una a caso
    const a = n || pick(TABLES), b = rnd(1, 10), t = rnd(0, 9), p = a * b;
    if (t < 4) return num(`${a} × ${b} = ❓`, p, 'Quanto fa?', [a, 1, 2]);
    if (t < 6) return num(`${b} × ${a} = ❓`, p, 'Quanto fa?', [a, 1, 2]);
    if (t < 8) return num(`${a} × ❓ = ${p}`, b, 'Che numero manca?', [1, 2, 3]);
    return num(`${p} ÷ ${a} = ❓`, b, `Dividi! Pensa alla tabellina del ${a}.`, [1, 2, 3]);
  };
  Quiz.mount({
    el: $('lTab'), key: 'livia-tab-level', tab: 'tabelline', lang: null, pick: true,
    praise: ['🌟 Esatto!', '🌟 Bravissima Livia!', '🌟 Perfetto!'], retryOk: '✅ Giusto! Al prossimo, al primo colpo!', tryAgain: '🤔 Ci sei quasi, riprova!',
    levels: [...TABLES.map(n => ({ name: `Tabellina del ${n}`, short: String(n), intro: '', make: domanda(n) })), { name: 'Tutte le tabelline', short: '🎯', intro: '', make: domanda(0) }]
  });
  // promemoria: tutte le tabelline da guardare
  $('lTab').insertAdjacentHTML('beforeend', '<details class="tb-ref"><summary>📖 Guarda le tabelline</summary><div class="tb-grid">'
    + TABLES.map(a => `<div class="tb-t"><b>Tabellina del ${a}</b>${Array.from({ length: 10 }, (_, i) => `${a} × ${i + 1} = ${a * (i + 1)}`).join('<br>')}</div>`).join('') + '</div></details>');
})();
