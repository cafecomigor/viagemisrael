// Todas as peças do guarda-roupa da viagem.
// Pra adicionar uma peça nova: coloque a foto (com fundo, .jpg) em assets/<categoria>/,
// gere a versão recortada em assets_cutout/<categoria>/ (fundo transparente) e adicione uma linha aqui.

const CALCAS = [
  { id: "jeans-claro", nome: "Jeans azul claro", img: "assets_cutout/calcas/jeans-claro.png" },
  { id: "caqui", nome: "Calça caqui/bege", img: "assets_cutout/calcas/caqui.png" },
  { id: "jeans-cinza", nome: "Jeans cinza", img: "assets_cutout/calcas/jeans-cinza.png" },
];

// "branco" tem 3 unidades reais na mala -> pode repetir à vontade nas sugestões.
// as outras têm 1 unidade cada -> o gerador tenta não repetir elas.
const CAMISETAS = [
  { id: "marrom", nome: "Camiseta marrom", img: "assets_cutout/camisetas/marrom.png", unidades: 1 },
  { id: "oliva", nome: "Camiseta verde-oliva", img: "assets_cutout/camisetas/oliva.png", unidades: 1 },
  { id: "branco", nome: "Camiseta branca", img: "assets_cutout/camisetas/branco.png", unidades: 3 },
  { id: "preto", nome: "Camiseta preta", img: "assets_cutout/camisetas/preto.png", unidades: 1 },
];

const REGATAS = [
  { id: "branco", nome: "Regata branca", img: "assets_cutout/regatas/branco.png" },
  { id: "preto", nome: "Regata preta", img: "assets_cutout/regatas/preto.png" },
  { id: "camel", nome: "Regata camel", img: "assets_cutout/regatas/camel.png" },
  { id: "cinza", nome: "Regata cinza", img: "assets_cutout/regatas/cinza.png" },
];

// camisas boxy = as "sobreposições" que se vestem abertas por cima da camiseta/regata.
// São 5 peças únicas — a ideia é usar as 5 ao longo da viagem, não deixar nenhuma de fora.
// Nota: assumi que a listrada de manga curta é a de algodão e a de manga longa é a jeans/chambray —
// se estiver trocado, é só inverter os nomes aqui.
const CAMISAS = [
  { id: "linho-creme", nome: "Linho creme, manga curta", img: "assets_cutout/camisas/linho-creme.png", modesto: true },
  { id: "listrada-curta", nome: "Listrada de algodão, manga curta", img: "assets_cutout/camisas/listrada-curta.png", modesto: false },
  { id: "listrada-longa", nome: "Listrada jeans (chambray), manga longa", img: "assets_cutout/camisas/listrada-longa.png", modesto: true },
  { id: "oliva-longa", nome: "Verde-oliva, manga longa", img: "assets_cutout/camisas/oliva-longa.png", modesto: true },
  { id: "terracota", nome: "Terracota (linho), manga curta", img: "assets_cutout/camisas/terracota.png", modesto: false },
];

const TENIS = { nome: "New Balance branco/marinho", img: "assets_cutout/tenis/new-balance.png" };

// O roteiro oficial da viagem (1-7 de agosto). "tipo" define o quão discreto o look precisa ser:
// - modesto: reuniões oficiais, memoriais, lugares religiosos -> sempre com camisa por cima, mangas cobrindo
// - quente: dia de calor/atividade ao ar livre -> regata liberada
// - casual: dia livre/chegada/partida -> qualquer combinação serve
// - misto: parte do dia é oficial, parte é livre
const ROTEIRO = [
  { dia: 1, data: "Sáb 1/8", local: "Chegada em Jerusalém + jantar de boas-vindas", tipo: "casual" },
  { dia: 2, data: "Dom 2/8", local: "MFA, Yad Vashem, Cidade Velha (Muro das Lamentações, Via Dolorosa)", tipo: "modesto" },
  { dia: 3, data: "Seg 3/8", local: "Getsêmani, Túmulo do Jardim, Museu Friends of Zion, Cidade de Davi", tipo: "modesto" },
  { dia: 4, data: "Ter 4/8", local: "Galileia — Yardenit, Cafarnaum, barco no Mar da Galileia", tipo: "quente" },
  { dia: 5, data: "Qua 5/8", local: "Alma Center / Julis (manhã oficial) + Haifa (tarde casual)", tipo: "misto" },
  { dia: 6, data: "Qui 6/8", local: "Kibbutz Nir Oz + Memorial do Festival Nova", tipo: "modesto" },
  { dia: 7, data: "Sex 7/8", local: "Peres Center for Peace and Innovation + partida", tipo: "casual" },
];
