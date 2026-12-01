const { experiences, filterByArea } = require('../dados');
const assert = require('node:assert/strict');
const testCase = typeof test === 'function' ? test : require('node:test');
testCase('Todas mostra as quatro experiências sem duplicatas', () => {
  assert.equal(filterByArea('Todas').length, 4);
  assert.equal(new Set(experiences.map(item => item.id)).size, 4);
});
testCase('Front-end inclui os dois trabalhos e Testes aponta para Speedwagon', () => {
  assert.deepEqual(filterByArea('Front-end').map(item => item.id), ['speedwagon', 'pinup']);
  assert.deepEqual(filterByArea('Testes').map(item => item.id), ['speedwagon']);
});
