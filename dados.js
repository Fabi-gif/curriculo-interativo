const experiences = [
  {
    id: "v2",
    company: "V2 Integradora de Soluções",
    role: "Inteligência de Projetos",
    when: "2026",
    areas: ["IA generativa"],
    tags: ["Python","Google Gemini","RAG","Embeddings"],
    text: "Desenvolvi uma aplicação em Python e Gemini para comparar contratos em PDF. Usei busca semântica para localizar cláusulas e vincular as respostas aos trechos de origem."
  },
  {
    id: "speedwagon",
    company: "Speedwagon Serviço e Informática",
    role: "Desenvolvedora front-end",
    when: "Freelance · set. a nov. de 2026",
    areas: ["Front-end","Testes"],
    tags: ["React","JavaScript","Material UI","Jest"],
    text: "Desenvolvi funcionalidades para aplicações web com React, JavaScript e Material UI. Integrei serviços, corrigi falhas na plataforma e escrevi e mantive testes unitários com Jest."
  },
  {
    id: "riot",
    company: "Operações Riot Games",
    role: "Suporte técnico e atendimento a jogadores",
    when: "2022–2024",
    areas: ["Suporte"],
    tags: ["Zendesk","HTML","Suporte técnico"],
    text: "Atendi jogadores pela Contax (2022–2023) e prestei suporte técnico pela TDCX (2023–2024). Registrei incidentes no Zendesk e encaminhei falhas para análise."
  },
  {
    id: "pinup",
    company: "Pin-Up",
    role: "Desenvolvedora web",
    when: "2018–2020",
    areas: ["Front-end"],
    tags: ["WordPress","HTML","CSS","JavaScript"],
    text: "Customizei interfaces de e-commerce em WordPress. Melhorei o cadastro de produtos e organizei dimensões, peso e imagens nas páginas das peças."
  }
];

function filterByArea(area) {
  return experiences.filter(job => area === 'Todas' || job.areas.includes(area));
}

const curriculo = { experiences, filterByArea };

if (typeof module !== 'undefined') {
  module.exports = curriculo;
}
