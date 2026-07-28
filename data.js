// Todas as peças do guarda-roupa da viagem.
// Pra adicionar uma peça nova: coloque a foto em assets/<categoria>/ e adicione uma linha aqui.

const CALCAS = [
  { id: "jeans-claro", nome: "Jeans azul claro", img: "assets/calcas/jeans-claro.jpg" },
  { id: "caqui", nome: "Calça caqui/bege", img: "assets/calcas/caqui.jpg" },
  { id: "jeans-cinza", nome: "Jeans cinza", img: "assets/calcas/jeans-cinza.jpg" },
];

const CAMISETAS = [
  { id: "marrom", nome: "Camiseta marrom", img: "assets/camisetas/marrom.jpg" },
  { id: "oliva", nome: "Camiseta verde-oliva", img: "assets/camisetas/oliva.jpg" },
  { id: "branco", nome: "Camiseta branca", img: "assets/camisetas/branco.jpg" },
  { id: "preto", nome: "Camiseta preta", img: "assets/camisetas/preto.jpg" },
];

const REGATAS = [
  { id: "branco", nome: "Regata branca", img: "assets/regatas/branco.jpg" },
  { id: "preto", nome: "Regata preta", img: "assets/regatas/preto.jpg" },
  { id: "camel", nome: "Regata camel", img: "assets/regatas/camel.jpg" },
  { id: "cinza", nome: "Regata cinza", img: "assets/regatas/cinza.jpg" },
];

// camisas = as "sobreposições" boxy que se vestem por cima da camiseta/regata
const CAMISAS = [
  { id: "linho-creme", nome: "Linho creme, manga curta", img: "assets/camisas/linho-creme.jpg", modesto: true },
  { id: "listrada-curta", nome: "Listrada azul, manga curta", img: "assets/camisas/listrada-curta.jpg", modesto: false },
  { id: "listrada-longa", nome: "Listrada azul, manga longa", img: "assets/camisas/listrada-longa.jpg", modesto: true },
  { id: "oliva-longa", nome: "Verde-oliva, manga longa", img: "assets/camisas/oliva-longa.jpg", modesto: true },
  { id: "terracota", nome: "Terracota (linho), manga curta", img: "assets/camisas/terracota.jpg", modesto: false },
];

const TENIS = { nome: "New Balance branco/marinho", img: "assets/tenis/new-balance.jpg" };

// O roteiro oficial da viagem (1-7 de agosto). "tipo" define o quão discreto o look precisa ser:
// - modesto: reuniões oficiais, memoriais, lugares religiosos -> sempre com camisa por cima, mangas cobrindo
// - quente: dia de calor/atividade ao ar livre -> regata liberada, camisa por cima é opcional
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
