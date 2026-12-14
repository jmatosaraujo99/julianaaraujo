// Teste da lógica do tempo do Temporizador.
// Corre de dentro da pasta do site:  node _testes/temporizador.test.mjs
// (a pasta começa por _ e o GitHub Pages não a publica)
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import vm from "node:vm";
import assert from "node:assert/strict";

const pagina = readFileSync(fileURLToPath(new URL("../temporizador.html", import.meta.url)), "utf8");
const bloco = pagina.match(/<script id="relogio-logica">([\s\S]*?)<\/script>/);
assert.ok(bloco, "falta o bloco <script id=\"relogio-logica\"> na página");
const caixa = vm.createContext({});
vm.runInContext(bloco[1], caixa);
const R = caixa.RELOGIO;

let n = 0;
function ok(nome, f) { f(); n++; console.log("ok  " + nome); }

ok("conta pela hora de fim, mesmo sem ninguém olhar durante muito tempo", () => {
  let agora = 1000;
  const r = R.criar(() => agora);
  r.definir(300000); r.iniciar();
  agora += 299500; assert.equal(r.resto(), 500);
  agora += 60000; assert.equal(r.resto(), 0);
});
ok("a pausa guarda o que falta e o tempo parado não conta", () => {
  let agora = 0;
  const r = R.criar(() => agora);
  r.definir(60000); r.iniciar();
  agora = 12345; r.pausar();
  assert.equal(r.aCorrer, false);
  agora = 999999; assert.equal(r.resto(), 47655);
  r.iniciar(); agora += 7655; assert.equal(r.resto(), 40000);
});
ok("iniciar duas vezes não estica o tempo e recomeçar volta ao total", () => {
  let agora = 0;
  const r = R.criar(() => agora);
  r.definir(10000); r.iniciar();
  agora = 4000; r.iniciar(); assert.equal(r.resto(), 6000);
  r.recomecar(); assert.equal(r.resto(), 10000); assert.equal(r.aCorrer, true);
  agora = 20000; r.pausar(); r.iniciar(); assert.equal(r.aCorrer, false, "com zero não arranca");
});
ok("tempo à medida: limites e valores estranhos", () => {
  assert.equal(R.medida("7", "30"), 450000);
  assert.equal(R.medida("", "45"), 45000);
  assert.equal(R.medida("-3", "75"), 59000);
  assert.equal(R.medida("500", "x"), 99 * 60000);
  assert.equal(R.medida("", ""), 0);
});
ok("o número mostrado", () => {
  assert.equal(R.texto(300000), "5:00");
  assert.equal(R.texto(299999), "5:00");
  assert.equal(R.texto(299000), "4:59");
  assert.equal(R.texto(59001), "1:00");
  assert.equal(R.texto(10001), "0:11");
  assert.equal(R.texto(10000), "10");
  assert.equal(R.texto(1), "1");
  assert.equal(R.texto(99 * 60000 + 59000), "99:59");
});
ok("as fases: calma, aperto, final e fim", () => {
  const f = (r, t) => R.fase(r * 1000, t * 1000);
  assert.equal(f(300, 300), "calma"); assert.equal(f(60, 300), "aperto"); assert.equal(f(10, 300), "final"); assert.equal(f(0, 300), "fim");
  assert.equal(f(25, 60), "calma"); assert.equal(f(24, 60), "aperto");
  assert.equal(f(15, 20), "calma"); assert.equal(f(8, 20), "final");
});
console.log(n + " testes passaram");
