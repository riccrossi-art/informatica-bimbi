// Livia: Moltiplicazioni semplici (gruppi uguali, somma ripetuta, tabelline, righe e colonne, problemi)
// Dipende da: js/common.js, js/quiz.js
(() => {
  const { rnd, pick, numOptions } = Quiz;
  const FRUTTA = ['🍎', '🍪', '⭐', '🐞', '🍓', '🎈', '🐟', '🌷'];
  const num = (big, ans, prompt, d, extra) => ({ id: prompt + big, prompt, big, optClass: 'num', options: numOptions(ans, 4, d || [1, 2, 3]), ...extra });

  const gruppi = () => {
    const a = rnd(2, 5), b = rnd(2, 5), e = pick(FRUTTA);
    return num(Array.from({ length: a }, () => e.repeat(b)).join('   |   '), a * b, `${a} gruppi da ${b}: quanti ce ne sono in tutto?`, [a, b, 1], { bigClass: 'mid' });
  };
  const somma = () => {
    const a = rnd(2, 5), b = rnd(2, 9);
    return num(`${Array(a).fill(b).join(' + ')} = ${a} × ❓`, b, 'Quante volte si ripete il numero?'.replace('Quante volte si ripete il numero?', 'Completa la moltiplicazione!'), [1, 2, a], { bigClass: 'mid' });
  };
  const tabellina = lista => () => {
    const a = pick(lista), b = rnd(1, 10), t = rnd(0, 2);
    if (t === 0) return num(`${a} × ${b} = ❓`, a * b, 'Quanto fa?', [a, 1, 2 * a]);
    if (t === 1) return num(`${b} × ${a} = ❓`, a * b, 'Quanto fa?', [a, 1, 2 * a]);
    return num(`${a} × ❓ = ${a * b}`, b, 'Che numero manca?', [1, 2, 3]);
  };
  const righe = () => {
    const r = rnd(2, 5), c = rnd(2, 6), t = rnd(0, 3);
    if (t === 0) { const e = pick(FRUTTA); return num('', r * c, `${r} righe da ${c}: quanti ce ne sono?`, [c, r, 1], { html: Array(r).fill(e.repeat(c)).join('<br>'), bigClass: 'mid' }); }
    if (t === 1) return num(`Livia ha ${r} scatole con ${c} biscotti in ognuna. Quanti biscotti ha in tutto?`, r * c, 'Problema', [c, r, 1], { bigClass: 'text' });
    if (t === 2) return num(`Ogni cestino contiene ${c} mele. Quante mele ci sono in ${r} cestini?`, r * c, 'Problema', [c, r, 1], { bigClass: 'text' });
    return num(`${r * c} ÷ ${r} = ❓`, c, 'Il contrario della moltiplicazione! Pensa: ' + r + ' × ❓ = ' + r * c, [1, 2, r]);
  };
  Quiz.mount({
    el: $('lMolt'), key: 'livia-molt-level', tab: 'molt', lang: null,
    praise: ['🌟 Esatto!', '🌟 Bravissima Livia!', '🌟 Perfetto!'], retryOk: '✅ Giusto! Al prossimo, al primo colpo!', tryAgain: '🤔 Ci sei quasi, riprova!',
    levels: [
      { name: 'Gruppi uguali', intro: 'Moltiplicare vuol dire contare gruppi tutti uguali.', make: gruppi },
      { name: 'Somma ripetuta', intro: '3 × 4 vuol dire 4 + 4 + 4.', make: somma },
      { name: 'Tabelline del 2, 5 e 10', intro: 'Le tabelline più facili.', make: tabellina([2, 5, 10]) },
      { name: 'Tabelline del 3 e del 4', intro: 'Ora anche il 3 e il 4!', make: tabellina([3, 4]) },
      { name: 'Righe, colonne e problemi', intro: 'Righe e colonne, problemi e il contrario: la divisione.', make: righe }
    ]
  });
})();
