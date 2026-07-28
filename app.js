// Lógica de combinação de looks ("packing sudoku"): monta um look por dia sem repetir
// exatamente a mesma combinação (calça + parte de cima + camisa), respeitando o quanto
// cada dia do roteiro precisa ser mais discreto ou mais à vontade.

function pickRandom(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

function combosPossiveis() {
  const tops = CAMISETAS.length + REGATAS.length; // 8
  const overlays = CAMISAS.length + 1; // +1 = sem sobreposição
  return CALCAS.length * tops * overlays;
}

function gerarRotina() {
  const usados = new Set();
  const dias = [];

  for (const info of ROTEIRO) {
    let tentativas = 0;
    let escolha = null;

    while (tentativas < 200) {
      tentativas++;
      const calca = pickRandom(CALCAS);

      let baseTipo, base;
      if (info.tipo === "quente") {
        baseTipo = Math.random() < 0.7 ? "regata" : "camiseta";
      } else if (info.tipo === "modesto") {
        baseTipo = "camiseta"; // regata sozinha não é discreta o suficiente
      } else {
        baseTipo = Math.random() < 0.5 ? "camiseta" : "regata";
      }
      base = baseTipo === "regata" ? pickRandom(REGATAS) : pickRandom(CAMISETAS);

      let camisa = null;
      if (info.tipo === "modesto") {
        camisa = pickRandom(CAMISAS.filter((c) => c.modesto));
      } else if (info.tipo === "quente") {
        camisa = Math.random() < 0.5 ? pickRandom(CAMISAS) : null;
      } else {
        camisa = Math.random() < 0.75 ? pickRandom(CAMISAS) : null;
      }

      const chave = [calca.id, baseTipo, base.id, camisa ? camisa.id : "nenhuma"].join("|");
      if (!usados.has(chave)) {
        usados.add(chave);
        escolha = { calca, baseTipo, base, camisa };
        break;
      }
    }

    if (!escolha) {
      // não deveria acontecer com esse acervo, mas evita travar caso aconteça
      const calca = pickRandom(CALCAS);
      const base = pickRandom(CAMISETAS);
      escolha = { calca, baseTipo: "camiseta", base, camisa: null };
    }

    dias.push({ info, ...escolha });
  }

  return dias;
}

function pecaCard(img, nome) {
  return `
    <div class="peca">
      <img src="${img}" alt="${nome}" loading="lazy" />
      <span>${nome}</span>
    </div>`;
}

function renderDia(d) {
  const tipoLabel = {
    modesto: "Discreto (oficial/religioso)",
    quente: "Calor/atividade",
    casual: "Livre",
    misto: "Meio período oficial",
  }[d.info.tipo];

  let pecasHtml = pecaCard(d.calca.img, d.calca.nome);
  pecasHtml += pecaCard(d.base.img, d.base.nome);
  if (d.camisa) pecasHtml += pecaCard(d.camisa.img, d.camisa.nome + " (aberta por cima)");
  pecasHtml += pecaCard(TENIS.img, TENIS.nome);

  return `
    <article class="dia-card tipo-${d.info.tipo}">
      <header>
        <h3>Dia ${d.info.dia} — ${d.info.data}</h3>
        <span class="tag tag-${d.info.tipo}">${tipoLabel}</span>
      </header>
      <p class="local">${d.info.local}</p>
      <div class="pecas-grid">${pecasHtml}</div>
    </article>`;
}

function renderRotina() {
  const dias = gerarRotina();
  document.getElementById("rotina").innerHTML = dias.map(renderDia).join("");
}

function renderCatalogo() {
  const grupos = [
    ["Calças (3)", CALCAS],
    ["Camisetas (4)", CAMISETAS],
    ["Regatas (4)", REGATAS],
    ["Camisas boxy — sobreposição (5)", CAMISAS],
  ];
  let html = "";
  for (const [titulo, itens] of grupos) {
    html += `<h3>${titulo}</h3><div class="pecas-grid">`;
    html += itens.map((p) => pecaCard(p.img, p.nome)).join("");
    html += `</div>`;
  }
  html += `<h3>Tênis (1 — o mesmo o tempo todo)</h3><div class="pecas-grid">${pecaCard(TENIS.img, TENIS.nome)}</div>`;
  document.getElementById("catalogo").innerHTML = html;
}

document.getElementById("btn-gerar").addEventListener("click", renderRotina);

document.getElementById("total-pecas").textContent =
  CALCAS.length + CAMISETAS.length + REGATAS.length + CAMISAS.length + 1;
document.getElementById("total-combos").textContent = combosPossiveis();

renderCatalogo();
renderRotina();
