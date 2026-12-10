const experiences = [
  {
    id: "v2",
    company: "V2 Integradora de Soluções",
    role: "Inteligência de Projetos",
    when: "Jan. 2026 – dez. 2026",
    areas: ["IA generativa", "Dados", "Automação"],
    tags: ["Python", "SQL", "IA generativa"],
    text: "Desenvolvi um protótipo com IA generativa para identificar requisitos técnicos em editais de licitação. Estruturei a triagem dos documentos e a comparação de especificações para apoiar a revisão. Usei Python e SQL para consultar, conferir e organizar os dados e realizei testes exploratórios do protótipo."
  },
  {
    id: "speedwagon",
    company: "Speedwagon Serviço e Informática",
    role: "Desenvolvedora front-end",
    when: "Freelance · 2026",
    areas: ["Front-end","Testes"],
    tags: ["React", "JavaScript", "APIs REST", "Jest"],
    text: "Mantive e ampliei funcionalidades web com React e JavaScript. Corrigi bugs, aprimorei interfaces, integrei APIs REST e escrevi e mantive testes unitários com Jest."
  },
  {
    id: "riot",
    company: "Riot Games · Operações TDCX e Contax S.A.",
    role: "Suporte técnico e atendimento a jogadores",
    when: "2022–2024",
    areas: ["Suporte"],
    tags: ["Zendesk", "Gestão de chamados", "SLAs"],
    text: "Atuei como Analista de Suporte Técnico na TDCX (2023–2024) e como Analista de Suporte ao Cliente na Contax S.A. (2022–2023). Investiguei incidentes, documentei ocorrências e encaminhei casos às equipes especializadas. Acompanhei os chamados e os prazos de atendimento pelo Zendesk."
  },
  {
    id: "pinup",
    company: "Pin-Up",
    role: "Desenvolvedora web",
    when: "2018–2020",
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
