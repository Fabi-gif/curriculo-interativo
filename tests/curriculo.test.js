const assert = require('node:assert/strict');
const { test } = require('node:test');
const { execFileSync } = require('node:child_process');
const { mkdtempSync, readFileSync, rmSync } = require('node:fs');
const { tmpdir } = require('node:os');
const { join } = require('node:path');
const { experiences, filterByArea } = require('../dados');

test('Todas mostra cada experiência uma vez', () => {
  assert.deepEqual(filterByArea('Todas'), experiences);
  assert.equal(new Set(experiences.map(job => job.id)).size, experiences.length);
});

test('Cada filtro retorna as experiências da sua área', () => {
  assert.deepEqual(filterByArea('Front-end').map(job => job.id), ['speedwagon', 'pinup']);
  assert.deepEqual(filterByArea('Testes').map(job => job.id), ['speedwagon']);
  assert.deepEqual(filterByArea('IA generativa').map(job => job.id), ['v2']);
  assert.deepEqual(filterByArea('Suporte').map(job => job.id), ['riot']);
  assert.deepEqual(filterByArea('Desconhecida'), []);
});

test('O HTML publicado acompanha os dados das experiências', () => {
  execFileSync(process.execPath, [join(__dirname, '../scripts/atualizar-experiencias.mjs'), '--check']);
});

test('A exportação inclui recursos locais e o nome do PDF', () => {
  const directory = mkdtempSync(join(tmpdir(), 'curriculo-'));
  try {
    const output = join(directory, 'curriculo.html');
    execFileSync(process.execPath, [join(__dirname, '../scripts/exportar-html.mjs'), output]);
    const html = readFileSync(output, 'utf8');

    assert.match(html, /data:image\/png;base64,/);
    assert.match(html, /data:application\/pdf;base64,[^"]+" download="curriculo-fabiana\.pdf"/);
    assert.match(html, /<style>/);
    for (const job of experiences) {
      assert.ok(html.includes('<article class="job" id="' + job.id + '"'));
    }
    assert.doesNotMatch(html, /<script[^>]+src=|(?:src|href)="(?:assets\/|vendor\/|style\.css)/);
  } finally {
    rmSync(directory, { recursive: true, force: true });
  }
});
