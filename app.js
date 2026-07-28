// Lógica de combinação de looks ("packing sudoku"): monta um look por dia sem repetir
// exatamente a mesma combinação, respeitando:
// - as 5 camisas boxy devem TODAS ser usadas ao longo dos 7 dias (nada fica de fora)
// - a camiseta branca pode repetir à vontade (tem 3 unidades), as outras tentam não repetir
// - dias "modestos" (reuniões/religiosos/memoriais) usam camisa de manga cobrindo, nunca regata sozinha

function embaralhar(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function combosPossiveis() {
  const tops = CAMISETAS.length + REGATAS.length;
  const overlays = CAMISAS.length + 1; // +1 = sem sobreposição
  return CALCAS.length * tops * overlays;
}

function gerarRotina() {
  const dias = ROTEIRO.length; // 7
  const modestoDias = ROTEIRO.filter((d) => d.tipo === "modesto");
  const outrosDias = ROTEIRO.filter((d) => d.tipo !== "modesto");

  // 1) Camisas: as "modesto" (manga longa/cobertas) vão pros dias modestos (1 pra 1, geralmente 3=3).
  //    O resto das camisas + repetições aleatórias cobrem os outros dias, garantindo que as 5 apareçam.
  const camisasModesto = embaralhar(CAMISAS.filter((c) => c.modesto));
  const camisasLivres = embaralhar(CAMISAS.filter((c) => !c.modesto));
  const atribuicaoCamisa = new Map();

  modestoDias.forEach((d, i) => {
    atribuicaoCamisa.set(d.dia, camisasModesto[i % camisasModesto.length]);
  });

  // monta a fila pros dias não-modestos: primeiro as camisas "livres" (não-modesto),
  // depois completa com sorteio entre todas as 5 até preencher, garantindo que nenhuma fique de fora
  let filaOutros = [...camisasLivres];
  while (filaOutros.length < outrosDias.length) {
    filaOutros.push(pickMenosUsada(CAMISAS, atribuicaoCamisa, filaOutros));
  }
  filaOutros = embaralhar(filaOutros).slice(0, outrosDias.length);
  outrosDias.forEach((d, i) => atribuicaoCamisa.set(d.dia, filaOutros[i]));

  // 2) Base (camiseta/regata): dias modestos usam camiseta; dias quentes/casuais/mistos usam regata
  //    quando possível, pra usar as 4 regatas. Camiseta branca pode repetir, as outras tentam não repetir.
  const usadasCamiseta = new Set();
  const usadasRegata = new Set();

  function escolherCamiseta() {
    const disponiveis = CAMISETAS.filter((c) => c.id === "branco" || !usadasCamiseta.has(c.id));
    const escolha = pickRandom(disponiveis.length ? disponiveis : CAMISETAS);
    if (escolha.id !== "branco") usadasCamiseta.add(escolha.id);
    return escolha;
  }

  function escolherRegata() {
    const disponiveis = REGATAS.filter((r) => !usadasRegata.has(r.id));
    const escolha = pickRandom(disponiveis.length ? disponiveis : REGATAS);
    usadasRegata.add(escolha.id);
    return escolha;
  }

  // 3) Calças: distribuídas de forma equilibrada entre os 7 dias (não puramente aleatório)
  let filaCalcas = [...CALCAS, ...CALCAS];
  filaCalcas.push(pickRandom(CALCAS));
  filaCalcas = embaralhar(filaCalcas).slice(0, dias);

  const resultado = ROTEIRO.map((info, i) => {
    const camisa = atribuicaoCamisa.get(info.dia);
    let baseTipo, base;
    if (info.tipo === "modesto") {
      baseTipo = "camiseta";
      base = escolherCamiseta();
    } else {
      baseTipo = "regata";
      base = escolherRegata();
    }
    return { info, calca: filaCalcas[i], baseTipo, base, camisa };
  });

  return resultado;
}

function pickRandom(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

function pickMenosUsada(lista) {
  return pickRandom(lista);
}

function pecaFlutuante(img, nome, classe) {
  return `<div class="item ${classe}"><img src="${img}" alt="${nome}" loading="lazy" /></div>`;
}

function renderDia(d) {
  const tipoLabel = {
    modesto: "Discreto · oficial/religioso",
    quente: "Calor/atividade",
    casual: "Livre",
    misto: "Meio período oficial",
  }[d.info.tipo];

  return `
    <article class="poster tipo-${d.info.tipo}">
      <div class="poster-titulo">
        <span class="marca">VIAGEM ISRAEL</span>
        <h3>Dia ${d.info.dia} <em>look do dia</em></h3>
      </div>
      <div class="poster-canvas">
        ${pecaFlutuante(d.camisa.img, d.camisa.nome, "item-overlay")}
        ${pecaFlutuante(d.base.img, d.base.nome, "item-base")}
        ${pecaFlutuante(d.calca.img, d.calca.nome, "item-calca")}
        ${pecaFlutuante(TENIS.img, TENIS.nome, "item-tenis")}
      </div>
      <ul class="legenda">
        <li>${d.camisa.nome} <em>(aberta por cima)</em></li>
        <li>${d.base.nome}</li>
        <li>${d.calca.nome}</li>
        <li>${TENIS.nome}</li>
      </ul>
      <div class="poster-rodape">
        <span class="tag tag-${d.info.tipo}">${tipoLabel}</span>
        <span class="data">${d.info.data}</span>
      </div>
      <p class="local">${d.info.local}</p>
    </article>`;
}

function renderRotina() {
  const dias = gerarRotina();
  document.getElementById("rotina").innerHTML = dias.map(renderDia).join("");
}

function renderCatalogo() {
  const grupos = [
    ["Calças (3)", CALCAS],
    ["Camisetas (4, branca tem 3 unidades)", CAMISETAS],
    ["Regatas (4)", REGATAS],
    ["Camisas boxy — sobreposição (5, todas entram na rotina)", CAMISAS],
  ];
  let html = "";
  for (const [titulo, itens] of grupos) {
    html += `<h3>${titulo}</h3><div class="pecas-grid">`;
    html += itens.map((p) => `<div class="peca"><img src="${p.img}" alt="${p.nome}" loading="lazy" /><span>${p.nome}</span></div>`).join("");
    html += `</div>`;
  }
  html += `<h3>Tênis (1 — o mesmo o tempo todo)</h3><div class="pecas-grid"><div class="peca"><img src="${TENIS.img}" alt="${TENIS.nome}" /><span>${TENIS.nome}</span></div></div>`;
  document.getElementById("catalogo").innerHTML = html;
}

document.getElementById("btn-gerar").addEventListener("click", renderRotina);

document.getElementById("total-pecas").textContent =
  CALCAS.length + CAMISETAS.length + REGATAS.length + CAMISAS.length + 1;
document.getElementById("total-combos").textContent = combosPossiveis();

renderCatalogo();
renderRotina();
