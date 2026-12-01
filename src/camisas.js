/* ============================================================
   OLGAR IMPORTS — camisas.js
   ÚNICO lugar para cadastrar camisas. Usado pelo carrossel da
   página inicial (index.html) e pela página de catálogo (camisas.html).

   COMO ADICIONAR UMA CAMISA:
   1. Coloque a foto na pasta certa (img/camisas/seleção/ ou img/camisas/clubes/...)
   2. Adicione UMA linha em SELECOES ou CLUBES (veja os exemplos abaixo)
   3. Pronto: ela aparece no catálogo. Para aparecer também no
      carrossel da home, coloque  carrossel:true  na linha.
   ============================================================ */

/* Preços padrão (mude aqui para alterar todos de uma vez).
   Para um preço diferente numa camisa, adicione  preco:'R$ 000,00'  na linha dela. */
const PRECO_SELECAO = 'R$ 199,90';
const PRECO_CLUBE   = 'R$ 169,90';

/* ── SELEÇÕES ──────────────────────────────────────────────
   nome → nome exibido     | bandeira → emoji
   arq1 → camisa principal | arq2 → camisa visitante (null se não tiver)
   Fotos ficam em img/camisas/seleção/
   ────────────────────────────────────────────────────────── */
const PASTA_SELECAO = 'img/camisas/seleção/';

const SELECOES = [
  { nome:'Brasil',          bandeira:'🇧🇷', arq1:'brasil1.jpg',        arq2:'brasil2.jpg',        carrossel:true, nomes:['Brasil Amarela','Brasil Azul'] },
  { nome:'Argentina',       bandeira:'🇦🇷', arq1:'argentina1.jpg',     arq2:'argentina2.jpg',     carrossel:true },
  { nome:'Portugal',        bandeira:'🇵🇹', arq1:'portugal.jpg',       arq2:'portugal2.jpg',      carrossel:true },
  { nome:'França',          bandeira:'🇫🇷', arq1:'frança1.jpg',        arq2:'frança2.jpg',        carrossel:true },
  { nome:'Espanha',         bandeira:'🇪🇸', arq1:'espanha1.jpg',       arq2:'espanha2.jpg',       carrossel:true },
  { nome:'Alemanha',        bandeira:'🇩🇪', arq1:'alemanha1.jpg',      arq2:'alemanha2.jpg',      carrossel:true },
  { nome:'Holanda',         bandeira:'🇳🇱', arq1:'holanda1.jpg',       arq2:'holanda2.jpg',       carrossel:true },
  { nome:'Uruguai',         bandeira:'🇺🇾', arq1:'uruguai1.jpg',       arq2:'uruguai2.jpg',       carrossel:true },
  { nome:'Marrocos',        bandeira:'🇲🇦', arq1:'marrocos1.jpg',      arq2:'marrocos2.jpg',      carrossel:true },
  { nome:'México',          bandeira:'🇲🇽', arq1:'mexico1.jpg',        arq2:'mexico2.jpg' },
  { nome:'Bélgica',         bandeira:'🇧🇪', arq1:'belgica1.jpg',       arq2:'belgica2.jpg' },
  { nome:'Colômbia',        bandeira:'🇨🇴', arq1:'colombia1.jpg',      arq2:'colombia2.jpg' },
  { nome:'EUA',             bandeira:'🇺🇸', arq1:'usa1.jpg',           arq2:'usa2.jpg' },
  { nome:'Canadá',          bandeira:'🇨🇦', arq1:'canada1.jpg',        arq2:'canada2.jpg' },
  { nome:'Senegal',         bandeira:'🇸🇳', arq1:'senegal1.jpg',       arq2:'senegal2.jpg' },
  { nome:'Coreia do Sul',   bandeira:'🇰🇷', arq1:'coreiadosul1.jpg',   arq2:'coreiadosul2.jpg' },
  { nome:'Japão',           bandeira:'🇯🇵', arq1:'japão1.jpg',         arq2:null },
  { nome:'Austrália',       bandeira:'🇦🇺', arq1:'australia1.jpg',     arq2:'australia2.jpg' },
  { nome:'Equador',         bandeira:'🇪🇨', arq1:'equador1.jpg',       arq2:'equador2.jpg' },
  { nome:'Paraguai',        bandeira:'🇵🇾', arq1:'paraguai1.jpg',      arq2:'paraguai2.jpg' },
  { nome:'Turquia',         bandeira:'🇹🇷', arq1:'turquia1.jpg',       arq2:'turquia2.jpg' },
  { nome:'Suécia',          bandeira:'🇸🇪', arq1:'suecia1.jpg',        arq2:'suecia2.jpg' },
  { nome:'Noruega',         bandeira:'🇳🇴', arq1:'noruega1.jpg',       arq2:'noruega2.jpg' },
  { nome:'Suíça',           bandeira:'🇨🇭', arq1:'suica1.jpg',         arq2:'suica2.jpg' },
  { nome:'Áustria',         bandeira:'🇦🇹', arq1:'austria1.jpg',       arq2:'austria2.jpg' },
  { nome:'Escócia',         bandeira:'🏴',  arq1:'escocia1.jpg',       arq2:'escocia2.jpg' },
  { nome:'Tchéquia',        bandeira:'🇨🇿', arq1:'tchequia1.jpg',      arq2:'tchequia2.jpg' },
  { nome:'Bósnia',          bandeira:'🇧🇦', arq1:'bosnia1.jpg',        arq2:'bosnia2.jpg' },
  { nome:'Tunísia',         bandeira:'🇹🇳', arq1:'tunisia1.jpg',       arq2:'tunisia2.jpg' },
  { nome:'Egito',           bandeira:'🇪🇬', arq1:'egito1.jpg',         arq2:'egito2.jpg' },
  { nome:'África do Sul',   bandeira:'🇿🇦', arq1:'africa1.jpg',        arq2:'africa2.jpg' },
  { nome:'RD Congo',        bandeira:'🇨🇩', arq1:'rdcongo1.jpg',       arq2:'rdcongo2.jpg' },
  { nome:'Cabo Verde',      bandeira:'🇨🇻', arq1:'caboverde1.jpg',     arq2:'caboverde2.jpg' },
  { nome:'Costa do Marfim', bandeira:'🇨🇮', arq1:'costadomarfim.jpg',  arq2:'costadomarfim2.jpg' },
  { nome:'Arábia Saudita',  bandeira:'🇸🇦', arq1:'arabiasaudita1.jpg', arq2:'arabiasaudita2.jpg' },
  { nome:'Iraque',          bandeira:'🇮🇶', arq1:'iraque1.jpg',        arq2:'iraque2.jpg' },
  { nome:'Irã',             bandeira:'🇮🇷', arq1:'ira1.jpg',           arq2:'ira2.jpg' },
  { nome:'Jordânia',        bandeira:'🇯🇴', arq1:'jordania1.jpg',      arq2:null },
  { nome:'Qatar',           bandeira:'🇶🇦', arq1:'qatar1.jpg',         arq2:'qatar2.jpg' },
  { nome:'Nova Zelândia',   bandeira:'🇳🇿', arq1:'novazelandia1.jpg',  arq2:'novazelandia2.jpg' },
  { nome:'Uzbequistão',     bandeira:'🇺🇿', arq1:'uzbequistão1.jpg',   arq2:null },
  { nome:'Argélia',         bandeira:'🇩🇿', arq1:'argelia1.jpg',       arq2:'argelia2.jpg' },
  { nome:'Haiti',           bandeira:'🇭🇹', arq1:'haiti1.jpg',         arq2:'haiti2.jpg' },
  { nome:'Curaçao',         bandeira:'🇨🇼', arq1:'curacao1.jpg',       arq2:'curacao2.jpg' },
];

/* ── CLUBES ────────────────────────────────────────────────
   nome → nome exibido
   img  → caminho da foto a partir de img/camisas/clubes/
   Exemplo para adicionar o Flamengo:
   { nome:'Flamengo 2026', img:'brasileirão/flamengo/26_27/flamengo1_frente.webp', carrossel:true },
   ────────────────────────────────────────────────────────── */
const PASTA_CLUBES = 'img/camisas/clubes/';

const CLUBES = [
  { nome:'Grêmio 2026',        img:'brasileirão/gremio/26_27/gremio1_frente.webp',        carrossel:true },
  { nome:'Internacional 2026', img:'brasileirão/internacional/26_27/inter1_frente.webp',  carrossel:true },
  /* ADICIONE NOVOS CLUBES AQUI */
];

/* ============================================================
   LISTA UNIFICADA (não precisa mexer daqui para baixo)
   ============================================================ */
const TODAS_CAMISAS = [];

CLUBES.forEach(c => TODAS_CAMISAS.push({
  nome: c.nome,
  bandeira: '',
  cat: 'Clubes',
  img: encodeURI(PASTA_CLUBES + c.img),
  preco: c.preco || PRECO_CLUBE,
  carrossel: !!c.carrossel,
}));

SELECOES.forEach(s => {
  const nomes = s.nomes || [`${s.nome} — Principal`, `${s.nome} — Visitante`];
  TODAS_CAMISAS.push({
    nome: nomes[0],
    bandeira: s.bandeira,
    cat: 'Seleções',
    img: encodeURI(PASTA_SELECAO + s.arq1),
    preco: s.preco || PRECO_SELECAO,
    carrossel: !!s.carrossel,
  });
  if (s.arq2) TODAS_CAMISAS.push({
    nome: nomes[1],
    bandeira: s.bandeira,
    cat: 'Seleções',
    img: encodeURI(PASTA_SELECAO + s.arq2),
    preco: s.preco || PRECO_SELECAO,
    carrossel: false,
  });
});

/* Link do WhatsApp já com o nome da camisa na mensagem */
function linkWhatsapp(nomeCamisa) {
  const txt = `Olá! Tenho interesse na camisa ${nomeCamisa}.`;
  return 'https://wa.me/5554992940913?text=' + encodeURIComponent(txt);
}
