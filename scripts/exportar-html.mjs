// Gera uma cópia portátil a partir dos mesmos arquivos usados no GitHub Pages.
import { readFileSync, writeFileSync } from 'node:fs';

const root = new URL('../', import.meta.url);
const read = file => readFileSync(new URL(file, root), 'utf8');
const inlineScript = file => '<script>' + read(file).replaceAll('</script', '<\\/script') + '</script>';

let page = read('index.html');
const deferred = [];
page = page.replace(/<script( defer)? src="([^"]+)"><\/script>/g, (_, defer, file) => {
  if (!defer) return inlineScript(file);
  deferred.push(inlineScript(file));
  return '';
});
page = page.replace('</body>', () => deferred.join('\n') + '\n</body>');
page = page.replace('<link rel="stylesheet" href="style.css">', () => '<style>\n' + read('style.css') + '</style>');
page = page.replace('download>Baixar currículo', 'download="curriculo-fabiana.pdf">Baixar currículo');

const mimeTypes = { png: 'image/png', pdf: 'application/pdf' };
page = page.replace(/(src|href)="(assets\/[^"]+\.(png|pdf))"/g, (_, attribute, file, ext) => {
  const base64 = readFileSync(new URL(file, root)).toString('base64');
  return attribute + '="data:' + mimeTypes[ext] + ';base64,' + base64 + '"';
});
page = page.replace('<html lang="pt-BR">', () => '<html lang="pt-BR">\n<!-- ' + read('vendor/LICENSE-React.txt') + ' -->');
writeFileSync(process.argv[2] || new URL('curriculo-fabiana.html', root), page);
