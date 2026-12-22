const experiences = [
  {
    id: "v2",
    company: "V2 Integradora de Soluções",
    role: "Inteligência de Projetos",
    when: "Jan. 2026 – dez. 2026",
    areas: ["IA generativa", "Dados", "Automação", "Testes"],
    tags: ["Python", "IA generativa", "Google Gemini", "SQL", "SQLite", "Excel"],
    text: "Desenvolvi o Cérebro de Licitações em Python. Integrei a API do Google Gemini à triagem de PDFs e estruturei instruções para comparar os requisitos do edital com os anexos. Usei SQL e SQLite para conferir dados, implementei a geração da planilha de preços em Excel e fiz testes exploratórios do fluxo."
  },
  {
    id: "speedwagon",
    company: "Speedwagon Serviço e Informática",
    role: "Desenvolvedora front-end",
    when: "Jun. 2026 – dez. 2026 · Freelance",
    areas: ["Front-end","Testes"],
    tags: ["React", "JavaScript", "APIs REST", "Material UI", "Jest"],
    text: "Desenvolvi e mantive interfaces com React, JavaScript e Material UI. Integrei funcionalidades a APIs REST, corrigi falhas de interface e escrevi testes unitários com Jest."
  },
  {
    id: "riot",
    company: "TDCX · Operação Riot Games",
    role: "Analista de Suporte Técnico",
    when: "Set. 2023 – out. 2024",
    areas: ["Suporte"],
    tags: ["Zendesk", "Gestão de chamados", "SLAs"],
    text: "Investiguei incidentes técnicos relatados por jogadores. Registrei os diagnósticos no Zendesk, encaminhei casos complexos e acompanhei os prazos de atendimento."
  },
  {
    id: "contax",
    company: "Contax S.A. · Operação Riot Games",
    role: "Analista de Suporte ao Cliente",
    when: "Jun. 2022 – jul. 2023",
    areas: ["Suporte"],
    tags: ["Zendesk", "HTML", "Documentação"],
    text: "Acompanhei solicitações de jogadores pelo Zendesk, documentei ocorrências e encaminhei problemas às equipes responsáveis. Usei HTML para deixar as orientações mais fáceis de ler."
  },
  {
    id: "pinup",
    company: "Pin-Up",
    role: "Desenvolvedora web",
    when: "Abr. 2018 – set. 2020",
    areas: ["Front-end"],
    tags: ["WordPress","HTML","CSS","JavaScript"],
    text: "Desenvolvi e personalizei interfaces de e-commerce em WordPress com HTML, CSS e JavaScript. Aprimorei o painel administrativo e organizei as informações dos produtos para facilitar a manutenção do catálogo."
  }
];

function filterByArea(area) {
  return experiences.filter(job => area === 'Todas' || job.areas.includes(area));
}

const curriculo = { experiences, filterByArea };

if (typeof module !== 'undefined') {
  module.exports = curriculo;
}
