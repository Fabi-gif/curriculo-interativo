import { readFileSync, writeFileSync } from 'node:fs';
import curriculo from '../dados.js';

const index = new URL('../index.html', import.meta.url);
const start = '          <!-- INÍCIO: experiências geradas -->';
const end = '          <!-- FIM: experiências geradas -->';
const entities = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };

function escapeHtml(value) {
  return value.replace(/[&<>"']/g, character => entities[character]);
}

function renderExperience(job) {
  const tags = job.tags.map(tag => '                <li>' + escapeHtml(tag) + '</li>').join('\n');

  return `          <article class="job" id="${escapeHtml(job.id)}" tabindex="-1">
            <div class="job-meta"><span class="diamond" aria-hidden="true">✧</span>${escapeHtml(job.when)}</div>
            <div>
              <p class="company">${escapeHtml(job.company)}</p>
              <h3>${escapeHtml(job.role)}</h3>
              <p class="description">${escapeHtml(job.text)}</p>
              <ul class="tags" aria-label="Tecnologias">
${tags}
              </ul>
            </div>
          </article>`;
}

const current = readFileSync(index, 'utf8');
const startIndex = current.indexOf(start);
const endIndex = current.indexOf(end);
if (startIndex === -1 || endIndex <= startIndex) {
  throw new Error('Marcadores da seção de experiências ausentes ou fora de ordem.');
}

const cards = curriculo.experiences.map(renderExperience).join('\n');
const updated = current.slice(0, startIndex + start.length) + '\n' + cards + '\n' + current.slice(endIndex);

if (process.argv.includes('--check')) {
  if (updated !== current) {
    throw new Error('Experiências desatualizadas. Execute npm run atualizar:experiencias.');
  }
} else if (updated !== current) {
  writeFileSync(index, updated, 'utf8');
}
