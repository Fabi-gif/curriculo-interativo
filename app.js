const { createElement, Fragment, useEffect, useLayoutEffect, useState } = React;

const areas = ['Todas', ...new Set(curriculo.experiences.flatMap(job => job.areas))];
const cards = Array.from(document.querySelectorAll('#trajetoria .job'));

function ExperienceFilters() {
  const [selectedArea, setSelectedArea] = useState('Todas');
  const [linkedJob, setLinkedJob] = useState(() => window.location.hash.slice(1));
  const jobs = curriculo.filterByArea(selectedArea);

  useEffect(() => {
    function showLinkedJob() {
      const jobId = window.location.hash.slice(1);
      if (cards.some(card => card.id === jobId)) {
        setSelectedArea('Todas');
      }
      setLinkedJob(jobId);
    }

    window.addEventListener('hashchange', showLinkedJob);
    return () => window.removeEventListener('hashchange', showLinkedJob);
  }, []);

  useLayoutEffect(() => {
    const visibleIds = new Set(jobs.map(job => job.id));
    for (const card of cards) {
      card.hidden = !visibleIds.has(card.id);
    }
  }, [jobs]);

  useEffect(() => {
    cards.find(card => card.id === linkedJob)?.scrollIntoView();
  }, [linkedJob]);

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
  const countLabel = jobs.length === 1 ? '1 experiência' : jobs.length + ' experiências';

  return createElement(
    Fragment,
    null,
    createElement('div', { className: 'filters', role: 'group', 'aria-label': 'Filtrar por área' }, filters),
    createElement('p', { className: 'results-count', role: 'status' }, countLabel)
  );
}

ReactDOM.createRoot(document.getElementById('filtros-experiencia')).render(createElement(ExperienceFilters));
