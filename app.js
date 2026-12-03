const { createElement, Fragment, useEffect, useState } = React;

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
  const [linkedJob, setLinkedJob] = useState(() => window.location.hash.slice(1));

  useEffect(() => {
    function showLinkedJob() {
      const jobId = window.location.hash.slice(1);
      if (curriculo.experiences.some(job => job.id === jobId)) {
        setSelectedArea('Todas');
      }
      setLinkedJob(jobId);
    }

    window.addEventListener('hashchange', showLinkedJob);
    return () => window.removeEventListener('hashchange', showLinkedJob);
  }, []);

  useEffect(() => {
    if (curriculo.experiences.some(job => job.id === linkedJob)) {
      document.getElementById(linkedJob)?.scrollIntoView();
    }
  }, [linkedJob]);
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
    createElement('p', { className: 'results-count', role: 'status' }, countLabel),
    jobs.map(job => createElement(ExperienceCard, { key: job.id, job }))
  );
}

ReactDOM.createRoot(document.getElementById('trajetoria')).render(createElement(ExperienceList));
