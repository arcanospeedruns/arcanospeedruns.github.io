/* ============================================================
   PROJETOS DO PORTFÓLIO (português e inglês no mesmo lugar)
   Para adicionar ou editar um projeto, mexa só nesta lista. Os cartões são
   montados na hora de gerar o site (portfolio.njk) e cada um leva direto
   para a página do projeto.

   Texto que muda com o idioma: { pt: "...", en: "..." }. Texto igual nos dois
   (nomes próprios, ferramentas): escreva uma vez só.
   area: aparece no topo do cartão (Dados, Código...).
   capa: imagem 2:1 (ex.: 1200 × 600), caminho a partir da raiz do site. Sem capa,
     o cartão mostra o nome curto em letras grandes sobre o fundo escolhido em "fundo".
   fundo: "dados", "produto" ou "dev" (só vale para cartões sem capa).
   status: "andamento", "concluido" ou "breve".
   contexto: frase do cartão.
   stack: ferramentas, mostradas como etiquetas no cartão.
   pagina: página do projeto, relativa ao portfólio ("projetos/x.html"); abre no
     mesmo idioma. Sem página, use link.
   link: endereço de fora (GitHub), para projeto sem página aqui. Sem pagina e sem
     link (projeto "breve"), o cartão não é clicável.
   ============================================================ */
const projetos = [
  {
    id: "pdv",
    area: { pt: "Código", en: "Code" },
    capa: { pt: "/projetos/pdv/capa.webp", en: "/projetos/pdv/capa-en.webp" },
    nome: { pt: "PONTO DE VENDA", en: "POINT OF SALE" },
    curto: "PDV",
    contexto: {
      pt: "Sistema de ponto de venda com API em Python e PostgreSQL. Produtos, estoque, caixa e vendas já funcionam; a tela em React é o próximo passo.",
      en: "Point of sale system with a Python and PostgreSQL API. Products, stock, cash register and sales already work; the React interface comes next.",
    },
    status: "andamento",
    stack: ["Python", "FastAPI", "PostgreSQL", "Docker", "pytest"],
    link: "https://github.com/arcanospeedruns/pdv-fullstack",
  },
  {
    id: "animablocos",
    area: { pt: "TCC, em equipe", en: "Final project, team" },
    capa: "/projetos/animablocos/capa.webp",
    nome: "ANIMABLOCOS",
    curto: "BLOCOS",
    contexto: {
      pt: "Editor visual que transforma blocos em animação 2D, com um interpretador próprio. É o meu TCC de Ciência da Computação na PUC-SP, feito em equipe.",
      en: "Visual editor that turns blocks into 2D animation, with its own interpreter. It is my Computer Science final project at PUC-SP, built as a team. The editor is in Portuguese.",
    },
    status: "andamento",
    stack: ["JavaScript", "Blockly", "Canvas", "Vitest"],
    link: "https://github.com/arcanospeedruns/tcc",
  },
  {
    id: "cignamed",
    area: { pt: "Dados", en: "Data" },
    capa: { pt: "/projetos/cignamed/capa.webp", en: "/projetos/cignamed/capa-en.webp" },
    nome: { pt: "TRÊS BASES, UM ESTUDO", en: "THREE DATABASES, ONE STUDY" },
    curto: "CIGNAMED",
    contexto: {
      pt: "Projeto do estágio na Cignamed: três bases de um estudo clínico, cada uma com um questionário diferente, unificadas em uma só. A junção passou de cerca de 2 meses para 2 minutos.",
      en: "Project from my internship at Cignamed: three clinical study databases, each with a different questionnaire, merged into one. Merging went from about 2 months to 2 minutes.",
    },
    status: "concluido",
    stack: ["Python", "pandas", "Excel", "REDCap"],
    pagina: "projetos/cignamed.html",
  },
  {
    id: "empregos",
    area: { pt: "Dados", en: "Data" },
    capa: { pt: "/projetos/empregos/capa.webp", en: "/projetos/empregos/capa-en.webp" },
    nome: { pt: "MAPA DO EMPREGO", en: "JOBS MAP" },
    curto: "EMPREGOS",
    contexto: {
      pt: "Mapa interativo do saldo de empregos formais no Brasil em 2026, por estado e município, com filtros de período e setor. Feito com os microdados do Novo CAGED.",
      en: "Interactive map of the net change in formal jobs in Brazil in 2026, by state and municipality, with period and sector filters. Built from Novo CAGED microdata, Brazil's register of formal hires and separations.",
    },
    status: "concluido",
    stack: ["Python", "pandas", "JavaScript", "D3"],
    pagina: "empregos.html",
  },
  {
    id: "datasus",
    area: { pt: "Dados", en: "Data" },
    capa: { pt: "/projetos/datasus/capa.webp", en: "/projetos/datasus/capa-en.webp" },
    nome: { pt: "SAÚDE PÚBLICA EM DADOS", en: "PUBLIC HEALTH IN DATA" },
    curto: "DATASUS",
    contexto: {
      pt: "Projeto pessoal com dados abertos do SUS: 107 milhões de internações financiadas pelo SUS entre 2015 e 2023, analisadas por volume, custo e mortalidade.",
      en: "Personal project with open data from SUS, Brazil's free public health system: 107 million hospital admissions funded by SUS between 2015 and 2023, analyzed by volume, cost and mortality.",
    },
    status: "concluido",
    stack: ["BigQuery", "SQL", "Python", "pandas", "Power BI"],
    pagina: "projetos/datasus.html",
  },
];

// entrega { pt: [...], en: [...] } com cada campo já no idioma certo
const noIdioma = (valor, idioma) => {
  if (Array.isArray(valor)) return valor.map((v) => noIdioma(v, idioma));
  if (valor && typeof valor === "object") {
    if ("pt" in valor && "en" in valor) return valor[idioma];
    return Object.fromEntries(Object.entries(valor).map(([k, v]) => [k, noIdioma(v, idioma)]));
  }
  return valor;
};
module.exports = { pt: noIdioma(projetos, "pt"), en: noIdioma(projetos, "en") };
