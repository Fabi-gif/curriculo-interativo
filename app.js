const { createElement, Fragment, useState } = React;

const areas = ['Todas', ...new Set(curriculo.experiences.flatMap(job => job.areas))];

function ExperienceCard({ job }) {
  const technologies = job.tags.map(tag => createElement('li', { key: tag }, tag));

  return createElement(
    'article',
    { className: 'job', id: job.id, tabIndex: -1 },
    createElement(
      'div',
      { className: 'job-meta' },
      createElement('span', { className: 'diamond', 'aria-hidden': true }, '✧'),
      job.when
    ),
    createElement(
      'div',
      null,
      createElement('p', { className: 'company' }, job.company),
      createElement('h3', null, job.role),
      createElement('p', { className: 'description' }, job.text),
      createElement('ul', { className: 'tags', 'aria-label': 'Tecnologias' }, technologies)
    )
  );
}

function ExperienceList() {
  const [selectedArea, setSelectedArea] = useState('Todas');
  const jobs = curriculo.filterByArea(selectedArea);
  const countLabel = jobs.length === 1 ? '1 experiência' : jobs.length + ' experiências';

  const filters = areas.map(area => createElement(
    'button',
    {
      key: area,
      type: 'button',
      'aria-pressed': area === selectedArea,
      onClick: () => setSelectedArea(area)
    },
    area
  ));

  return createElement(
    Fragment,
    null,
    createElement('div', { className: 'filters', role: 'group', 'aria-label': 'Filtrar por área' }, filters),
    createElement('span', { className: 'sr-only', role: 'status' }, countLabel),
    jobs.map(job => createElement(ExperienceCard, { key: job.id, job }))
  );
}

ReactDOM.createRoot(document.getElementById('trajetoria')).render(createElement(ExperienceList));

if (window.location.hostname === 'fabi-gif.github.io') {
  const project = window.location.pathname.split('/')[1] || 'fabi-gif.github.io';
  const repository = project === 'index.html' ? 'fabi-gif.github.io' : project;
  const sourceLink = document.getElementById('codigo-curriculo');
  sourceLink.href = 'https://github.com/Fabi-gif/' + repository;
  sourceLink.hidden = false;
}
