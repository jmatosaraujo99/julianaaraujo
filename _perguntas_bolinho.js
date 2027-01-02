// Gera bolinho-perguntas.json (as perguntas de origem do Bolinho, para a raspadinha de recursos.html).
// Correr sempre que se mudarem as perguntas em bolinho-da-sorte-app.html: node _perguntas_bolinho.js
const fs = require('fs'), vm = require('vm');
const html = fs.readFileSync('bolinho-da-sorte-app.html', 'utf8');
const ini = html.indexOf('const CONJUNTOS_BASE = [');
const fim = html.indexOf('\n];', ini);
if (ini < 0 || fim < 0) { console.error('CONJUNTOS_BASE não encontrado'); process.exit(1); }
const conjuntos = vm.runInNewContext('(' + html.slice(html.indexOf('[', ini), fim + 2) + ')');
const lista = conjuntos.flatMap(c => c.perguntas.map(p => [c.nome, String(p).trim()])).filter(([, p]) => p && !p.includes('{'));
if (lista.length < 100) { console.error('poucas perguntas:', lista.length); process.exit(1); }
fs.writeFileSync('bolinho-perguntas.json', JSON.stringify(lista));
console.log(conjuntos.length, 'conjuntos,', lista.length, 'perguntas');
